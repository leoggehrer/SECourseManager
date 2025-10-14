//@GeneratedCode
import { IdType, IdDefault } from '@app-models/i-key-model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiEntityBaseService } from '@app-services/api-entity-base.service';
import { environment } from '@environment/environment';
import { ICourseXStudent } from '@app-models/entities/app/i-course-x-student';
//@CustomImportBegin
import { map, Observable } from 'rxjs';
import { IStudent } from '@app/models/entities/data/i-student';
import { arrayToDate } from '@app/converter/date-converter';
//@CustomImportEnd
@Injectable({
  providedIn: 'root',
})
export class CourseXStudentService extends ApiEntityBaseService<ICourseXStudent> {
  constructor(public override http: HttpClient) {
    super(http, environment.API_BASE_URL + '/coursexstudents');
  }

  public override getItemKey(item: ICourseXStudent): IdType {
    return item?.id || IdDefault;
  }

//@CustomCodeBegin
public availableStudents(courseId: IdType): Observable<IStudent[]> {
  const url = `${this.ENDPOINT_URL}/availableStudents/${courseId}`;
    return this.http.get<IStudent[]>(`${url}`).pipe(
      map((response: IStudent[]) => {
        arrayToDate(response);
        return response;
      })
    );
}
//@CustomCodeEnd
}
