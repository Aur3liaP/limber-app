import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampagneTable } from './campagne-table';

describe('CampagneTable', () => {
  let component: CampagneTable;
  let fixture: ComponentFixture<CampagneTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampagneTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampagneTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
