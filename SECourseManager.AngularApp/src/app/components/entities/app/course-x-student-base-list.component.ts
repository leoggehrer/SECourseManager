//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { GenericEntityListComponent } from '@app/components/base/generic-entity-list.component';
import { ICourseXStudent } from '@app-models/entities/app/i-course-x-student';
import { CourseXStudentService } from '@app-services/http/entities/app/course-x-student-service';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class CourseXStudentBaseListComponent extends GenericEntityListComponent<ICourseXStudent> implements OnInit {
  constructor(
              protected dataAccessService: CourseXStudentService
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
