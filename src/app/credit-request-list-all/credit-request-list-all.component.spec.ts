import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditRequestListAllComponent } from './credit-request-list-all.component';

describe('CreditRequestListAllComponent', () => {
  let component: CreditRequestListAllComponent;
  let fixture: ComponentFixture<CreditRequestListAllComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreditRequestListAllComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditRequestListAllComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
