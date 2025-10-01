import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverAttendanceManagementComponent } from './driver-attendance-management.component';

describe('DriverAttendanceManagementComponent', () => {
  let component: DriverAttendanceManagementComponent;
  let fixture: ComponentFixture<DriverAttendanceManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverAttendanceManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriverAttendanceManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
