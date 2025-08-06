import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditRequestDetailReviewComponent } from './credit-request-detail-review.component';

describe('CreditRequestDetailReviewComponent', () => {
  let component: CreditRequestDetailReviewComponent;
  let fixture: ComponentFixture<CreditRequestDetailReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreditRequestDetailReviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditRequestDetailReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
