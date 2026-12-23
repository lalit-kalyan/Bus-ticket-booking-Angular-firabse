import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasangerDetailsComponent } from './pasanger-details.component';

describe('PasangerDetailsComponent', () => {
  let component: PasangerDetailsComponent;
  let fixture: ComponentFixture<PasangerDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasangerDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasangerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
