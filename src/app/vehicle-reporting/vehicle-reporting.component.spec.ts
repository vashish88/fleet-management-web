import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleReportingComponent } from './vehicle-reporting.component';

describe('VehicleReportingComponent', () => {
  let component: VehicleReportingComponent;
  let fixture: ComponentFixture<VehicleReportingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleReportingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleReportingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
