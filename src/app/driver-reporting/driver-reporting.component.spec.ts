import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverReportingComponent } from './driver-reporting.component';

describe('DriverReportingComponent', () => {
  let component: DriverReportingComponent;
  let fixture: ComponentFixture<DriverReportingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverReportingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriverReportingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
