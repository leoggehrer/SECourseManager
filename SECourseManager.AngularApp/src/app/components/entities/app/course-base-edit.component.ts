//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IdType, IdDefault, IKeyModel } from '@app/models/i-key-model';
import { GenericEditComponent } from '@app/components/base/generic-edit.component';
import { ICourse } from '@app-models/entities/app/i-course';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class CourseBaseEditComponent extends GenericEditComponent<ICourse> implements OnInit {
  constructor(public override activeModal: NgbActiveModal)
  {
    super(activeModal);
  }
  ngOnInit(): void {
  }

  public override getItemKey(item: ICourse): IdType {
    return item?.id || IdDefault;
  }

  public override get title(): string {
    return 'Course' + super.title;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
