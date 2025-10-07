//@GeneratedCode
import { IKeyModel } from '@app-models/i-key-model';
import { ICourse } from '@app-models/entities/app/i-course';
import { IStudent } from '@app-models/entities/data/i-student';
//@CustomImportBegin
//@CustomImportEnd
export interface ICourseXStudent extends IKeyModel {
  courseId: number;
  studentId: number;
  course: ICourse | null;
  student: IStudent | null;
//@CustomCodeBegin
//@CustomCodeEnd
}
