//@GeneratedCode
import { IdType, IdDefault } from '@app-models/i-key-model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiEntityBaseService } from '@app-services/api-entity-base.service';
import { environment } from '@environment/environment';
import { ICourseXStudent } from '@app-models/entities/app/i-course-x-student';
//@CustomImportBegin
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
//@CustomCodeEnd
}
