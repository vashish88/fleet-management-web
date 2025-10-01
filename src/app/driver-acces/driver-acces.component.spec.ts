import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverAccesComponent } from './driver-acces.component';

describe('DriverAccesComponent', () => {
  let component: DriverAccesComponent;
  let fixture: ComponentFixture<DriverAccesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverAccesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriverAccesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
