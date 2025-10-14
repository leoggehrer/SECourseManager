import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IQueryParams } from '@app/models/base/i-query-params';
import { ICourse } from '@app/models/entities/app/i-course';
import { ICourseXStudent } from '@app/models/entities/app/i-course-x-student';
import { IStudent } from '@app/models/entities/data/i-student';
import { IdType } from '@app/models/i-key-model';
import { CourseService } from '@app/services/http/entities/app/course-service';
import { CourseXStudentService } from '@app/services/http/entities/app/course-x-student-service';
import { MessageBoxService } from '@app/services/message-box-service.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';

@Component({
  selector: 'app-course-students',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, RouterModule],
  templateUrl: './course-students.component.html',
  styleUrl: './course-students.component.css'
})
export class CourseStudentsComponent implements OnInit {
  constructor(
    private courseService: CourseService,
    private courseStudentService: CourseXStudentService,
    private messageBoxService: MessageBoxService,
    private translateService: TranslateService
  ) {
  }

  // private courseService: CourseService = inject(CourseService);
  // private courseStudentService: CourseXStudentService = inject(CourseXStudentService);
  private courseId: IdType = 0;
  public selectedStudentId: IdType = 0;
  public course: ICourse = {} as ICourse;
  public courseXStudents: ICourseXStudent[] = [];
  public availableStudents: IStudent[] = [];

  ngOnInit(): void {
    this.courseId = Number(window.location.pathname.split('/').pop() || '0');
    this.loadCourse(this.courseId);
    this.loadCourseStudents(this.courseId);
    this.loadAvailableStudents(this.courseId);
  }

  private loadCourse(courseId: IdType): void {
    this.courseService.getById(courseId).subscribe(course => {
      this.course = course;
    });
  }
  private loadCourseStudents(courseId: IdType): void {
    const queryParams: IQueryParams = {
      filter: `CourseId == @0`,
      values: [courseId.toString()],
      includes: ['Student']
    };

    this.courseStudentService.query(queryParams).subscribe(courseStudents => {
      this.courseXStudents = courseStudents || [];
    });
  }
  private loadAvailableStudents(courseId: IdType): void {
    this.courseStudentService.availableStudents(courseId).subscribe(students => {
      this.availableStudents = students || [];
    });
  }

  public addCommand(): void {
    console.log('Add student with ID:', this.selectedStudentId);
    let courseStudent = {} as ICourseXStudent;
    courseStudent.courseId = this.courseId;
    courseStudent.studentId = this.selectedStudentId;
    this.courseStudentService.create(courseStudent).subscribe({
      next: () => {
        this.loadCourseStudents(this.courseId);
        this.loadAvailableStudents(this.courseId);
        this.selectedStudentId = 0;
      },
      error: (error) => {
        console.error('Error adding student to course:', error);
      }
    });
  }

  public async deleteCommand(item: ICourseXStudent) {
    const confirmed = await this.messageBoxService.confirm(
      this.translateService.instant('COMMON.DELETE_CONFIRM', { item: item.student?.lastName + ' ' + item.student?.firstName }),
      this.translateService.instant('COMMON.DELETE_TITLE')
    );
    if (confirmed) {
      this.courseStudentService.delete(item).subscribe({
        next: () => {
          this.loadCourseStudents(this.courseId);
          this.loadAvailableStudents(this.courseId);
        },
        error: (error) => {
          console.error('Error removing student from course:', error);
        }
      });
    }
  }
}
