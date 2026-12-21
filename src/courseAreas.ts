import areas from '../curriculum/course-areas.json';
import {groups, unique} from './tutorialCatalogue';
import {buildAreas} from './areaModel.mjs';
import type {Topic} from './tutorialCatalogue';
export type CourseArea = typeof areas[number] & {guide?:Topic,topics:{title:string,items:Topic[]}[],count:number,tutorialIds:string[]};
export const courseAreas:CourseArea[]=buildAreas(areas,groups);
export const tutorialIds=unique.map(t=>t.id);
