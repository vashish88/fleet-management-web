import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleTrackingLogComponent } from './vehicle-tracking-log.component';

describe('VehicleTrackingLogComponent', () => {
  let component: VehicleTrackingLogComponent;
  let fixture: ComponentFixture<VehicleTrackingLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleTrackingLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleTrackingLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
