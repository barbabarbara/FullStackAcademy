import raw from '../curriculum/coursebooks.json';
export type Quiz={question:string;choices:string[];correct:number;explanation:string};
export type BookLesson={index:number;title:string;kind:string;minutes:number|null;quiz?:Quiz[];tasks?:string[]};
export type Book={id:string;area:string;title:string;description:string;level:string;status:string;parts:{title:string;chapters:{title:string;lessons:BookLesson[]}[]}[];archive:number[]};
export const coursebooks:Book[]=raw;
export const bookLessons=(b:Book)=>b.parts.flatMap(p=>p.chapters.flatMap(c=>c.lessons));
export const lessonKey=(path:string)=>path.split('/').slice(-2).join('/');
export const bookHref=(id:string,index?:number)=>`#courses/${id}${index===undefined?'':`/${index}`}`;
