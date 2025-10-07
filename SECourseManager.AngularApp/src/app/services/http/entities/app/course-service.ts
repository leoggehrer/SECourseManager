//@GeneratedCode
import { IdType, IdDefault } from '@app-models/i-key-model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiEntityBaseService } from '@app-services/api-entity-base.service';
import { environment } from '@environment/environment';
import { ICourse } from '@app-models/entities/app/i-course';
//@CustomImportBegin
//@CustomImportEnd
@Injectable({
  providedIn: 'root',
})
export class CourseService extends ApiEntityBaseService<ICourse> {
  constructor(public override http: HttpClient) {
    super(http, environment.API_BASE_URL + '/courses');
  }

  public override getItemKey(item: ICourse): IdType {
    return item?.id || IdDefault;
  }

//@CustomCodeBegin
//@CustomCodeEnd
}
