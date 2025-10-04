import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsPatient } from './details-patient';

describe('DetailsPatient', () => {
  let component: DetailsPatient;
  let fixture: ComponentFixture<DetailsPatient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsPatient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsPatient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
