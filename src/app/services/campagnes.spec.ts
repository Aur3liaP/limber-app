import { TestBed } from '@angular/core/testing';

import { Campagnes } from './campagnes';

describe('Campagnes', () => {
  let service: Campagnes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Campagnes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
