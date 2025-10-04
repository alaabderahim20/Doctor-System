import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListePatient } from './liste-patient';

describe('ListePatient', () => {
  let component: ListePatient;
  let fixture: ComponentFixture<ListePatient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListePatient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListePatient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
