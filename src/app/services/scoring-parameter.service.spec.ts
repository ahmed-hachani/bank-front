import { TestBed } from '@angular/core/testing';

import { ScoringParameterService } from './scoring-parameter.service';

describe('ScoringParameterService', () => {
  let service: ScoringParameterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScoringParameterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
