//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IdType, IdDefault, IKeyModel } from '@app/models/i-key-model';
import { GenericEditComponent } from '@app/components/base/generic-edit.component';
import { ILecturer } from '@app-models/entities/data/i-lecturer';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class LecturerBaseEditComponent extends GenericEditComponent<ILecturer> implements OnInit {
  constructor(public override activeModal: NgbActiveModal)
  {
    super(activeModal);
  }
  ngOnInit(): void {
  }

  public override getItemKey(item: ILecturer): IdType {
    return item?.id || IdDefault;
  }

  public override get title(): string {
    return 'Lecturer' + super.title;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
