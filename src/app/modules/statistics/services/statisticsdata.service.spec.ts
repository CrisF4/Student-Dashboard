import { TestBed } from '@angular/core/testing';

import { StatisticsdataService } from './statisticsdata.service';

describe('StatisticsdataService', () => {
  let service: StatisticsdataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatisticsdataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
