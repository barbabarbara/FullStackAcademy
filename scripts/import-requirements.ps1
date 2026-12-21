[CmdletBinding()]
param([switch]$Apply)
$ErrorActionPreference = 'Stop'
$repo = 'barbabarbara/FullStackAcademy'
$root = Split-Path -Parent $PSScriptRoot
$register = Join-Path $root 'docs/requirements/requirements.json'
# Decode first: Windows PowerShell 5.1 can emit the JSON array as one pipeline object.
$decoded = Get-Content -LiteralPath $register -Raw -Encoding UTF8 | ConvertFrom-Json
$items = @($decoded)
if ($items.Count -eq 0) { throw 'The requirements register is empty.' }
$ids = @{}
foreach ($r in $items) {
    if ($r -is [array] -or $r.id -isnot [string] -or $r.id -notmatch '^(FR|NFR)-\d{3}$' -or $ids.ContainsKey($r.id)) { throw "Invalid or duplicate ID: $($r.id)" }
    foreach ($field in @('type','area','title','requirement','acceptance','source','priority','status','story')) {
        if ([string]::IsNullOrWhiteSpace([string]$r.$field)) { throw "Missing $field for $($r.id)" }
    }
    $ids[$r.id] = $true
}
Write-Host "Repository: $repo | Requirements: $($items.Count)"
$items | Group-Object type | Select-Object Name,Count | Format-Table -AutoSize
if (-not $Apply) {
    $items | Select-Object id,title,priority,status | Format-Table -AutoSize
    Write-Host 'Preview only. Nothing created. Run again with -Apply to create missing issues.'
    return
}
$ghCommand = Get-Command gh -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
if ($ghCommand) { $ghExe = $ghCommand.Source }
else {
    $ghExe = Join-Path $env:ProgramFiles 'GitHub CLI/gh.exe'
    if (-not (Test-Path -LiteralPath $ghExe -PathType Leaf)) { throw 'Install GitHub CLI and run gh auth login first.' }
}
function Invoke-Gh {
    param([string[]]$Arguments)
    $output = & $ghExe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "GitHub CLI failed (exit $LASTEXITCODE): $($Arguments[0]) $($Arguments[1]). Rerun after correcting the error; existing IDs will be skipped." }
    return $output
}
$info = (Invoke-Gh -Arguments @('repo','view',$repo,'--json','nameWithOwner,isEmpty,hasIssuesEnabled,viewerPermission,defaultBranchRef') | Out-String | ConvertFrom-Json)
if ($info.nameWithOwner -ne $repo -or $info.isEmpty -or -not $info.defaultBranchRef.name) { throw 'Expected a non-empty FullStackAcademy repository. Push the baseline first.' }
if (-not $info.hasIssuesEnabled) { throw 'Enable Issues in repository Settings > General > Features.' }
if ($info.viewerPermission -notin @('ADMIN','MAINTAIN','WRITE')) { throw 'Write permission is required.' }
# Require the committed register on the default branch before importing.
$branch = $info.defaultBranchRef.name
$null = Invoke-Gh -Arguments @('api',"repos/$repo/contents/docs/requirements/requirements.json?ref=$branch",'--jq','.sha')
$existing = @{}
$titles = @(Invoke-Gh -Arguments @('api','--paginate',"repos/$repo/issues?state=all&per_page=100",'--jq','.[] | select(.pull_request == null) | .title'))
foreach ($title in $titles) { if ($title -match '^\[(FR-\d{3}|NFR-\d{3})\]') { $existing[$Matches[1]] = $true } }
$labels = @{}
foreach ($label in @(Invoke-Gh -Arguments @('api','--paginate',"repos/$repo/labels?per_page=100",'--jq','.[].name'))) { $labels[$label] = $true }
function Ensure-Label([string]$Name,[string]$Color) {
    if (-not $labels.ContainsKey($Name)) {
        $null = Invoke-Gh -Arguments @('label','create',$Name,'--repo',$repo,'--color',$Color)
        $labels[$Name] = $true
    }
}
$created = 0; $skipped = 0
foreach ($r in $items) {
    if ($existing.ContainsKey($r.id)) { Write-Host "Skip $($r.id): already exists"; $skipped++; continue }
    $type = 'req:' + $r.type.ToLowerInvariant()
    $area = 'area:' + ($r.area.ToLowerInvariant() -replace '\s+','-')
    $priority = 'priority:' + $r.priority.ToLowerInvariant()
    $status = 'baseline:' + ($r.status.ToLowerInvariant() -replace '\s+','-')
    Ensure-Label $type '4054C7'
    Ensure-Label $area '0D9488'
    Ensure-Label $priority 'D97706'
    Ensure-Label $status '64748B'
    $body = @"
## Requirement $($r.id)

$($r.requirement)

**Area:** $($r.area)  
**Priority:** $($r.priority)  
**Baseline:** $($r.status)

## User story / stakeholder need

$($r.story)

## Acceptance criteria

- [ ] $($r.acceptance)
- [ ] Record verification evidence and review before closure.

## Traceability

Source: $($r.source)

[Acceptance specification](https://github.com/$repo/blob/$branch/docs/requirements/acceptance-criteria.md#$($r.id.ToLowerInvariant()))

Source implementation is not proof of live acceptance. Do not close solely on the basis of the baseline label.
"@
    $tmp = [IO.Path]::GetTempFileName()
    try {
        [IO.File]::WriteAllText($tmp,$body,[Text.UTF8Encoding]::new($false))
        $url = Invoke-Gh -Arguments @('issue','create','--repo',$repo,'--title',"[$($r.id)] $($r.title)",'--body-file',$tmp,'--label',"$type,$area,$priority,$status")
        $existing[$r.id] = $true; $created++
        Write-Host "Created $($r.id): $url"
        Start-Sleep -Seconds 2
    } finally { Remove-Item -LiteralPath $tmp -Force }
}
Write-Host "Complete: $created created, $skipped skipped. Review all issues at https://github.com/$repo/issues"
