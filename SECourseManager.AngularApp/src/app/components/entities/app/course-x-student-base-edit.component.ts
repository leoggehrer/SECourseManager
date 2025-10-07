//@GeneratedCode
import { Directive, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IdType, IdDefault, IKeyModel } from '@app/models/i-key-model';
import { GenericEditComponent } from '@app/components/base/generic-edit.component';
import { ICourseXStudent } from '@app-models/entities/app/i-course-x-student';
//@CustomImportBegin
//@CustomImportEnd
@Directive()
export abstract class CourseXStudentBaseEditComponent extends GenericEditComponent<ICourseXStudent> implements OnInit {
  constructor(public override activeModal: NgbActiveModal)
  {
    super(activeModal);
  }
  ngOnInit(): void {
  }

  public override getItemKey(item: ICourseXStudent): IdType {
    return item?.id || IdDefault;
  }

  public override get title(): string {
    return 'CourseXStudent' + super.title;
  }
//@CustomCodeBegin
//@CustomCodeEnd
}
