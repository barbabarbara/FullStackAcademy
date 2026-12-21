import React, { useState } from 'react';
type LogoTopic = { title: string; logo?: string };
export default function TechnologyLogo({topic}: {topic: LogoTopic}) {
  const [failed, setFailed] = useState(false);
  return <span className="tutorial-icon" aria-hidden="true">{topic.logo && !failed ?
    <img loading="lazy" alt="" width="44" height="44" src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${topic.logo}/${topic.logo}-original.svg`} onError={() => setFailed(true)}/> :
    <span>{topic.title.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</span>}</span>;
}
