//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { GenericEntityListComponent } from '@app/components/base/generic-entity-list.component';
import { ILecturer } from '@app-models/entities/data/i-lecturer';
import { LecturerService } from '@app-services/http/entities/data/lecturer-service';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class LecturerBaseListComponent extends GenericEntityListComponent<ILecturer> implements OnInit {
  constructor(
              protected dataAccessService: LecturerService
            )
  {
    super(dataAccessService);
  }
  ngOnInit(): void {
    this.reloadData();
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
