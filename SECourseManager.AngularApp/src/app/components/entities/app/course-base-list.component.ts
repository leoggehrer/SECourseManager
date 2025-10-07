//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { GenericEntityListComponent } from '@app/components/base/generic-entity-list.component';
import { ICourse } from '@app-models/entities/app/i-course';
import { CourseService } from '@app-services/http/entities/app/course-service';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class CourseBaseListComponent extends GenericEntityListComponent<ICourse> implements OnInit {
  constructor(
              protected dataAccessService: CourseService
            )
  {
    super(dataAccessService);
  }
  ngOnInit(): void {
    this.reloadData();
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
