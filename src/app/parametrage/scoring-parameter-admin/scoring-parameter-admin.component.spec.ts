import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScoringParameterAdminComponent } from './scoring-parameter-admin.component';

describe('ScoringParameterAdminComponent', () => {
  let component: ScoringParameterAdminComponent;
  let fixture: ComponentFixture<ScoringParameterAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScoringParameterAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScoringParameterAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
