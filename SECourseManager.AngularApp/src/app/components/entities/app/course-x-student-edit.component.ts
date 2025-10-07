//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CourseXStudentBaseEditComponent }from '@app/components/entities/app/course-x-student-base-edit.component';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  selector:'app-course-x-student-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './course-x-student-edit.component.html',
  styleUrl: './course-x-student-edit.component.css'
})
export class CourseXStudentEditComponent extends CourseXStudentBaseEditComponent {
//@CustomCodeBegin
//@CustomCodeEnd
}
