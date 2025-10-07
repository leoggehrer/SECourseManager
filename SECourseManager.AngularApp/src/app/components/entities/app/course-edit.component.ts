//@CustomCode
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CourseBaseEditComponent }from '@app/components/entities/app/course-base-edit.component';
import { ILecturer } from '@app-models/entities/data/i-lecturer';
import { LecturerService } from '@app-services/http/entities/data/lecturer-service';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  selector:'app-course-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './course-edit.component.html',
  styleUrl: './course-edit.component.css'
})
export class CourseEditComponent extends CourseBaseEditComponent implements OnInit {
  public lecturers: ILecturer[] = [];

  constructor(
    public override activeModal: NgbActiveModal,
    private lecturerService: LecturerService
  ) {
    super(activeModal);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.loadLecturers();
  }

  private loadLecturers(): void {
    this.lecturerService.getAll().subscribe({
      next: (response) => {
        this.lecturers = response || [];
      },
      error: (error) => {
        console.error('Error loading lecturers:', error);
      }
    });
  }

  // Getter und Setter für Startdatum
  get startDateString(): string {
    if (!this.dataItem?.startDate) return '';
    const date = new Date(this.dataItem.startDate);
    return this.formatDateForInput(date);
  }

  set startDateString(value: string) {
    if (this.dataItem && value) {
      this.dataItem.startDate = new Date(value);
    }
  }

  // Getter und Setter für Enddatum
  get endDateString(): string {
    if (!this.dataItem?.endDate) return '';
    const date = new Date(this.dataItem.endDate);
    return this.formatDateForInput(date);
  }

  set endDateString(value: string) {
    if (this.dataItem && value) {
      this.dataItem.endDate = new Date(value);
    }
  }

  // Hilfsmethode zum Formatieren des Datums für HTML5-Input
  private formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
