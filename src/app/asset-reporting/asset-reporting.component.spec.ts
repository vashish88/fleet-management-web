import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetReportingComponent } from './asset-reporting.component';

describe('AssetReportingComponent', () => {
  let component: AssetReportingComponent;
  let fixture: ComponentFixture<AssetReportingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetReportingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetReportingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
