//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ICourse } from '@app-models/entities/app/i-course';
import { CourseBaseListComponent }from '@app/components/entities/app/course-base-list.component';
import { CourseEditComponent }from '@app/components/entities/app/course-edit.component';
import { CourseService } from '@app-services/http/entities/app/course-service';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  standalone: true,
  selector:'app-course-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent extends CourseBaseListComponent {
  constructor(protected override dataAccessService: CourseService)
  {
    super(dataAccessService);
  }
  override ngOnInit(): void {
    this._queryParams.filter = 'title.ToLower().Contains(@0) OR description.ToLower().Contains(@0)';
    this.reloadData();
  }
  protected override getItemKey(item: ICourse): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Courses';
  }
  override getEditComponent() {
    return CourseEditComponent;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
