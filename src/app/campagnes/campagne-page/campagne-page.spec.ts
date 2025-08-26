import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampagnePage } from './campagne-page';

describe('CampagnePage', () => {
  let component: CampagnePage;
  let fixture: ComponentFixture<CampagnePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampagnePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampagnePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
