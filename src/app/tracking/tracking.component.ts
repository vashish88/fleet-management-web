import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';

@Component({
  selector: 'app-tracking',
  imports: [NavBarComponent, NavBarMainComponent, CanvasJSAngularChartsModule],
  templateUrl: './tracking.component.html',
  styleUrl: './tracking.component.css',
})
export class TrackingComponent {
  lineChartOptions = {
    animationEnabled: true,
    exportEnabled: true,
    title: {
      text: 'Daily Trafic Delivery Order',
      padding: 40,
      fontFamily: 'Varela',
      fontColor: '#8A8A8A',
      fontSize: 23,
    },
    axisY: {
      lineThickness: 0, // Hides the Y-axis line
      tickThickness: 0, // Hides the ticks on the Y-axis
      labelFormatter: function () {
        return '';
      }, // Hides the labels
    },
    toolTip: {
      shared: true, // Shared tooltip across all data series
      content: '{y}', // Custom tooltip content format
    },
    data: [
      {
        type: 'spline',
        markerType: 'circle', // Circle marker for the points
        markerColor: '#7183E6',
        markerSize: 12,
        lineColor: '#EA8D93',
        lineThickness: 4,
        dataPoints: [
          { label: '11 Nov', y: 25 },
          { label: '12 Nov', y: 40 },
          { label: '13 Nov', y: 21 },
          { label: '14 Nov', y: 24 },
          { label: '15 Nov', y: 20 },
          { label: '16 Nov', y: 20 },
          { label: '17 Nov', y: 17 },
        ],
        indexLabel: '{y}', // This will show the y value on each marker
        indexLabelFontColor: '#fefefe', // Color for the label
        indexLabelFontSize: 14, // Font size for the label
        indexLabelPlacement: 'outside',
        indexLabelBackgroundColor: '#7183E6',
        indexLabelPadding: 5,
      },
    ],
  };

  barChartOptions = {
    title: {
      text: 'TOP 5 Total Container Delivery per Site',
      padding: 40,
      fontFamily: 'Varela',
      fontColor: '#8A8A8A',
    },
    animationEnabled: true,
    axisY: {
      lineThickness: 0, // Hides the Y-axis line
      tickThickness: 0, // Hides the ticks on the Y-axis
      labelFormatter: function () {
        return '';
      }, // Hides the labels
    },
    data: [
      {
        color: '#5695F4',
        type: 'column',
        dataPoints: [
          { x: 1, y: 540, label: 'DEPO A' },
          { x: 2, y: 1230, label: 'DEPO B' },
          { x: 3, y: 970, label: 'DEPO C' },
          { x: 4, y: 1067, label: 'DEPO D' },
          { x: 5, y: 1103, label: 'DEPO E' },
        ],

        indexLabel: '{y}',
        indexLabelPlacement: 'inside', // Place the value outside the column
        indexLabelFontColor: '#fefefe', // Customize font color (optional)
        indexLabelFontSize: 14, // Customize font size (optional)
        indexLabelFontWeight: 'bold',
        indexLabelFontFamily: 'Varela',
        cornerRadius: 20,
      },
    ],

    dataPointMaxWidth: 60,
  };
}
