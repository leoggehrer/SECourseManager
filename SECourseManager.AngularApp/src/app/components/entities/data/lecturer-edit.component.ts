//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { LecturerBaseEditComponent }from '@app/components/entities/data/lecturer-base-edit.component';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  selector:'app-lecturer-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './lecturer-edit.component.html',
  styleUrl: './lecturer-edit.component.css'
})
export class LecturerEditComponent extends LecturerBaseEditComponent {
//@CustomCodeBegin
//@CustomCodeEnd
}
