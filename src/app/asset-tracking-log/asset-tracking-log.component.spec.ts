import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetTrackingLogComponent } from './asset-tracking-log.component';

describe('AssetTrackingLogComponent', () => {
  let component: AssetTrackingLogComponent;
  let fixture: ComponentFixture<AssetTrackingLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetTrackingLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetTrackingLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
