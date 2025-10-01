import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { ZoneListComponent } from '../components/zone-list/zone-list.component';
import { vehicleService } from '../services/vehicle.service';
import { assetService } from '../services/assets.service';
import { reportService } from '../services/report.service';

import * as echarts from 'echarts';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    CommonModule,
    ZoneListComponent,
  ],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
})
export class OverviewComponent implements OnInit {
  // References to chart containers
  @ViewChild('vehicleChart', { static: true }) vehicleChartEl!: ElementRef;
  @ViewChild('assetChart', { static: true }) assetChartEl!: ElementRef;
  @ViewChild('inspectionChart', { static: true })
  inspectionChartEl!: ElementRef;
  @ViewChild('maintenanceChart', { static: true })
  maintenanceChartEl!: ElementRef;

  // Selected zone data
  selectedType: 'vehicle' | 'asset' | 'inspection' | 'maintenance' | null =
    null;
  selectedZone: 'red' | 'yellow' | 'green' | null = null;
  selectedData: any[] = [];

  // Raw data
  vehicleZones: Record<string, any[]> = { red: [], yellow: [], green: [] };
  assetZones: Record<string, any[]> = { red: [], yellow: [], green: [] };
  inspectionZones: Record<string, any[]> = { red: [], yellow: [], green: [] };
  maintenanceZones: Record<string, any[]> = { red: [], yellow: [], green: [] };

  constructor(
    private vehicleService: vehicleService,
    private assetService: assetService,
    private reportService: reportService
  ) {}

  ngOnInit(): void {
    const today = new Date();
    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    // ---------------- VEHICLES ----------------
    this.vehicleService.getAllVehicles(1, 1000).subscribe((res: any) => {
      const red: any[] = [];
      const yellow: any[] = [];
      const green: any[] = [];

      res.data.forEach((v: any) => {
        const dates = [
          v.insurance_expiry_date,
          v.istimara_expiry_date,
          v.operating_card_expiry_date,
          v.mpvi_expiry_date,
        ];
        let isRed = false;
        let isYellow = false;

        for (const dateStr of dates) {
          if (!dateStr) {
            isRed = true;
            break;
          }
          const d = new Date(dateStr);
          if (d < today) {
            isRed = true;
            break;
          } else if (d <= next30Days) {
            isYellow = true;
          }
        }

        if (isRed) red.push(v);
        else if (isYellow) yellow.push(v);
        else green.push(v);
      });

      this.vehicleZones = { red, yellow, green };
      this.initPieChart(
        this.vehicleChartEl,
        green.length,
        yellow.length,
        red.length,
        'Vehicle Paperwork',
        'vehicle'
      );
    });

    // ---------------- ASSETS ----------------
    this.assetService.getAllAssets(1, 1000).subscribe((res: any) => {
      const red: any[] = [];
      const yellow: any[] = [];
      const green: any[] = [];

      res.data.forEach((a: any) => {
        const dates = [
          a.insurance_expiry_date,
          a.istimara_expiry_date,
          a.operating_card_expiry_date,
          a.mpvi_expiry_date,
        ];
        let isRed = false;
        let isYellow = false;

        for (const dateStr of dates) {
          if (!dateStr) {
            isRed = true;
            break;
          }
          const d = new Date(dateStr);
          if (d < today) {
            isRed = true;
            break;
          } else if (d <= next30Days) {
            isYellow = true;
          }
        }

        if (isRed) red.push(a);
        else if (isYellow) yellow.push(a);
        else green.push(a);
      });

      this.assetZones = { red, yellow, green };
      this.initPieChart(
        this.assetChartEl,
        green.length,
        yellow.length,
        red.length,
        'Asset Paperwork',
        'asset'
      );
    });

    // ---------------- INSPECTIONS ----------------
    this.reportService
      .getAllInspections(undefined, undefined, undefined, 1, 1000)
      .subscribe((res: any) => {
        const red: any[] = [];
        const yellow: any[] = [];
        const green: any[] = [];

        res.data.forEach((i: any) => {
          if (!i.condition_of_vehicle_acceptable) yellow.push(i);
          else if (i.vehicle_is_out_of_service) red.push(i);
          else green.push(i);
        });

        this.inspectionZones = { red, yellow, green };
        this.initPieChart(
          this.inspectionChartEl,
          green.length,
          yellow.length,
          red.length,
          'Vehicle Inspections',
          'inspection'
        );
      });

    // ---------------- MAINTENANCE ----------------
    this.reportService
      .getAllMaintenance(undefined, undefined, undefined, 1, 1000)
      .subscribe((res: any) => {
        const red: any[] = [];
        const yellow: any[] = [];
        const green: any[] = [];

        res.data.forEach((m: any) => {
          const notGood = Object.values(m).some((v) => v === 'I.R');
          const attention = Object.values(m).some((v) => v === 'I.R.W');
          if (notGood) red.push(m);
          else if (attention) yellow.push(m);
          else green.push(m);
        });

        this.maintenanceZones = { red, yellow, green };
        this.initPieChart(
          this.maintenanceChartEl,
          green.length,
          yellow.length,
          red.length,
          'Maintenance Status',
          'maintenance'
        );
      });
  }

  // ---------------- ECharts Helper ----------------
  initPieChart(
    container: ElementRef,
    green: number,
    yellow: number,
    red: number,
    title: string,
    type: string
  ) {
    const chart = echarts.init(container.nativeElement);
    const option = {
      title: { text: title, left: 'center' },
      tooltip: { trigger: 'item', formatter: '{b}: {c}' },
      legend: { bottom: 0 },
      series: [
        {
          type: 'pie',
          radius: '70%',
          data: [
            {
              value: green,
              name: 'Green Zone',
              itemStyle: { color: '#27AE60' },
            },
            {
              value: yellow,
              name: 'Yellow Zone',
              itemStyle: { color: '#F2C94C' },
            },
            { value: red, name: 'Red Zone', itemStyle: { color: '#EB5757' } },
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0,0,0,0.5)',
            },
          },
        },
      ],
    };
    chart.setOption(option);

    chart.on('click', (params: any) => {
      const zone = params.name.split(' ')[0].toLowerCase() as
        | 'green'
        | 'yellow'
        | 'red';
      this.selectedType = type as any;
      this.selectedZone = zone;

      if (type === 'vehicle') this.selectedData = this.vehicleZones[zone];
      else if (type === 'asset') this.selectedData = this.assetZones[zone];
      else if (type === 'inspection')
        this.selectedData = this.inspectionZones[zone];
      else if (type === 'maintenance')
        this.selectedData = this.maintenanceZones[zone];
    });
  }
}
