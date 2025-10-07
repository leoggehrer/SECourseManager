//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ILecturer } from '@app-models/entities/data/i-lecturer';
import { LecturerBaseListComponent }from '@app/components/entities/data/lecturer-base-list.component';
import { LecturerEditComponent }from '@app/components/entities/data/lecturer-edit.component';
import { LecturerService } from '@app-services/http/entities/data/lecturer-service';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  standalone: true,
  selector:'app-lecturer-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './lecturer-list.component.html',
  styleUrl: './lecturer-list.component.css'
})
export class LecturerListComponent extends LecturerBaseListComponent {
  constructor(protected override dataAccessService: LecturerService)
  {
    super(dataAccessService);
  }
  override ngOnInit(): void {
    this._queryParams.filter = 'personalNumber.ToLower().Contains(@0) OR title.ToLower().Contains(@0) OR firstName.ToLower().Contains(@0) OR lastName.ToLower().Contains(@0)';
    this.reloadData();
  }
  protected override getItemKey(item: ILecturer): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Lecturers';
  }
  override getEditComponent() {
    return LecturerEditComponent;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
