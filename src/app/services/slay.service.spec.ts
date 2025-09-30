import { TestBed } from '@angular/core/testing';

import { ServiceFunctions } from './slay.service';

describe('SlayService', () => {
  let service: ServiceFunctions;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceFunctions);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
