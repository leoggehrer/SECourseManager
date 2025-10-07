//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ICourseXStudent } from '@app-models/entities/app/i-course-x-student';
import { CourseXStudentBaseListComponent }from '@app/components/entities/app/course-x-student-base-list.component';
import { CourseXStudentEditComponent }from '@app/components/entities/app/course-x-student-edit.component';
import { CourseXStudentService } from '@app-services/http/entities/app/course-x-student-service';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  standalone: true,
  selector:'app-course-x-student-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './course-x-student-list.component.html',
  styleUrl: './course-x-student-list.component.css'
})
export class CourseXStudentListComponent extends CourseXStudentBaseListComponent {
  constructor(protected override dataAccessService: CourseXStudentService)
  {
    super(dataAccessService);
  }
  override ngOnInit(): void {
    this._queryParams.filter = '';
    this.reloadData();
  }
  protected override getItemKey(item: ICourseXStudent): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'CourseXStudents';
  }
  override getEditComponent() {
    return CourseXStudentEditComponent;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
