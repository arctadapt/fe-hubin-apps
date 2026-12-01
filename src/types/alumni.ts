import type {DataRecord} from './api';
import type {ApplyStatus, Job} from './recruitment';
export interface ProfileEntry extends DataRecord {id:string}
export interface AlumniDocument extends ProfileEntry {type:'cv'|'coverletter';file_name:string;file_size:number;mime_type:string}
export interface AlumniProfile extends DataRecord {
 id:string;username:string;first_name:string;last_name:string;email:string;phone:string;
 alumni:{full_name:string;nisn:string;major:string;start_date:string;end_date:string};
 expertises:ProfileEntry[];educations:ProfileEntry[];certifications:ProfileEntry[];work_experiences:ProfileEntry[];organization_experiences:ProfileEntry[];documents:AlumniDocument[];
}
export interface Application extends DataRecord {id:string;status:ApplyStatus;createdAt:string;job:Pick<Job,'id'|'title'|'position'|'description'|'placement'|'salary'>|null;answers?: (ProfileEntry & {title:string;user_answers?:{answer:string};UserAnswer?:{answer:string};user_answer?:{answer:string}})[];documents?:AlumniDocument[]}
export interface CareerEvent extends ProfileEntry {title:string;description:string;location:string;event_poster?:string;deletedAt?:string|null;createdAt:string}
export interface Announcement extends ProfileEntry {title:string;description?:string;content?:string;createdAt:string;image_path?:string}
