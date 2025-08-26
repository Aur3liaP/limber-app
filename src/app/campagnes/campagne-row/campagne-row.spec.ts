import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampagneRow } from './campagne-row';

describe('CampagneRow', () => {
  let component: CampagneRow;
  let fixture: ComponentFixture<CampagneRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampagneRow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampagneRow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
