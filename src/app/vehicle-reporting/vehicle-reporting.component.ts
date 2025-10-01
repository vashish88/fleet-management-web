import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
@Component({
  selector: 'app-vehicle-reporting',
  imports: [NavBarComponent, NavBarMainComponent, CanvasJSAngularChartsModule],
  templateUrl: './vehicle-reporting.component.html',
  styleUrl: './vehicle-reporting.component.css',
})
export class VehicleReportingComponent {
  barChartOptions = {
    animationEnabled: true,
    title: {
      text: 'Weekly Vehicle Status',
      padding: 40,
      fontFamily: 'Varela',
      fontColor: '#8A8A8A',
      fontSize: 23,
    },
    legend: {
      // Customizing the legend marker shape
      // You can use "square", "circle", "triangle", "cross", "star"
      markerSize: 20, // Adjust the size of the legend marker
      fontSize: 14, // Adjust the font size of the legend text
      fontFamily: 'Varela', // Customize the font family
      itemWidth: 200, // Control the width of each legend item
      horizontalAlign: 'center',
      verticalAlign: 'top',
    },
    axisY: {
      lineThickness: 0, // Hides the Y-axis line
      tickThickness: 0, // Hides the ticks on the Y-axis
      labelFormatter: function () {
        return '';
      }, // Hides the labels
    },
    data: [
      {
        type: 'stackedColumn',
        name: 'Vehicle Idle',
        legendMarkerType: 'square',
        showInLegend: true,
        explodeOnClick: true,
        indexLabelFontColor: '#fefefe',
        indexLabelFontFamily: 'Varela',
        indexLabelFontSize: '20',
        dataLabelPosition: 'center',
        color: '#82D01E',
        dataPoints: [
          { label: '11 Nov 21', y: 5 },
          { label: '12 Nov 21', y: null },
          { label: '13 Nov 21', y: 12 },
          { label: '14 Nov 21', y: 9 },
          { label: '15 Nov 21', y: 5 },
          { label: '16 Nov 21', y: 3 },
          { label: '17 Nov 21', y: 19 },
        ],
        dataLabel: true,
        toolTipContent: '{name}: <strong>{y}</strong>',
        indexLabel: '{y}',
        indexLabelPlacement: 'inside',
      },
      {
        type: 'stackedColumn',
        name: 'Vehicle Operation',
        legendMarkerType: 'square',
        showInLegend: true,
        explodeOnClick: true,
        indexLabelFontColor: '#fefefe',
        indexLabelFontFamily: 'Varela',
        indexLabelFontSize: '20',
        dataLabelPosition: 'center',
        color: '#832428',
        dataPoints: [
          { label: '11 Nov 21', y: 20 },
          { label: '12 Nov 21', y: 25 },
          { label: '13 Nov 21', y: 13 },
          { label: '14 Nov 21', y: 16 },
          { label: '15 Nov 21', y: 20 },
          { label: '16 Nov 21', y: 22 },
          { label: '17 Nov 21', y: 6 },
        ],
        dataLabel: true,
        toolTipContent: '{name}: <strong>{y}</strong>',
        indexLabel: '{y}',
        indexLabelPlacement: 'inside',
      },
    ],
    dataPointMaxWidth: 60,
  };

  lineChartOptions = {
    animationEnabled: true,
    exportEnabled: true,
    title: {
      text: 'Daily Delivery Order',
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
}
