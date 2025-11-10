import { TestBed } from '@angular/core/testing';

import { ExtebisitxaService } from './extebisitxa-service';

describe('ExtebisitxaService', () => {
  let service: ExtebisitxaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExtebisitxaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
