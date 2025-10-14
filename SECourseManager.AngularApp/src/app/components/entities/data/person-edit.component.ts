//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PersonBaseEditComponent }from '@app/components/entities/data/person-base-edit.component';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  selector:'app-person-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './person-edit.component.html',
  styleUrl: './person-edit.component.css'
})
export class PersonEditComponent extends PersonBaseEditComponent {
//@CustomCodeBegin
//@CustomCodeEnd
}
