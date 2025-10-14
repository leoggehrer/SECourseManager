//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { IPerson } from '@app-models/entities/data/i-person';
import { PersonBaseListComponent }from '@app/components/entities/data/person-base-list.component';
import { PersonEditComponent }from '@app/components/entities/data/person-edit.component';
import { PersonService } from '@app-services/http/entities/data/person-service';
//@CustomImportBegin
//@CustomImportEnd
@Component({
  standalone: true,
  selector:'app-person-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './person-list.component.html',
  styleUrl: './person-list.component.css'
})
export class PersonListComponent extends PersonBaseListComponent {
  constructor(protected override dataAccessService: PersonService)
  {
    super(dataAccessService);
  }
  override ngOnInit(): void {
    this._queryParams.filter = 'title.ToLower().Contains(@0) OR firstName.ToLower().Contains(@0) OR lastName.ToLower().Contains(@0)';
    this.reloadData();
  }
  protected override getItemKey(item: IPerson): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Persons';
  }
  override getEditComponent() {
    return PersonEditComponent;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
