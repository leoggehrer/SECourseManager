//@GeneratedCode
import { IKeyModel } from '@app-models/i-key-model';
import { ILecturer } from '@app-models/entities/data/i-lecturer';
//@CustomImportBegin
//@CustomImportEnd
export interface ICourse extends IKeyModel {
  lecturerId: number;
  title: string | null;
  description: string | null;
  startDate: Date;
  endDate: Date;
  lecturer: ILecturer | null;
//@CustomCodeBegin
//@CustomCodeEnd
}
