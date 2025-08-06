import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Simulation1Component } from './simulation1.component';

describe('Simulation1Component', () => {
  let component: Simulation1Component;
  let fixture: ComponentFixture<Simulation1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Simulation1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Simulation1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
