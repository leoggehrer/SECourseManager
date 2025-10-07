import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IQueryParams } from '@app/models/base/i-query-params';
import { ICourse } from '@app/models/entities/app/i-course';
import { ICourseXStudent } from '@app/models/entities/app/i-course-x-student';
import { IdType } from '@app/models/i-key-model';
import { CourseService } from '@app/services/http/entities/app/course-service';
import { CourseXStudentService } from '@app/services/http/entities/app/course-x-student-service';
import { TranslateModule } from '@ngx-translate/core';
import { filter } from 'rxjs';

@Component({
  selector: 'app-course-students',
  standalone: true,
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './course-students.component.html',
  styleUrl: './course-students.component.css'
})
export class CourseStudentsComponent implements OnInit {
  constructor(private courseService: CourseService,
              private courseStudentService: CourseXStudentService
  ) { 

    this.ngOnInit();
  }

  private courseId: IdType = 0;
  public course: ICourse = {} as ICourse;
  public courseXStudents: ICourseXStudent[] = [];

  ngOnInit(): void {
    this.courseId = Number(window.location.pathname.split('/').pop() || '0');
    this.loadCourse(this.courseId);
    this.loadCourseStudents(this.courseId);
  }

  private loadCourse(courseId: IdType): void {
    this.courseService.getById(courseId).subscribe(course => {
      this.course = course;
    });
  }
  private loadCourseStudents(courseId: IdType): void {
    const queryParams: IQueryParams= {
      filter: `CourseId == @0`,
      values: [courseId.toString()],
      includes: ['Student']
    };

    this.courseStudentService.query(queryParams).subscribe(courseStudents => {
      this.courseXStudents = courseStudents || [];
    });
  }
}
