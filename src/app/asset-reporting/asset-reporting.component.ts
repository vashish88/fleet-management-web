import { Component, OnInit } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import {
  CanvasJSAngularChartsModule,
  CanvasJS,
} from '@canvasjs/angular-charts';
@Component({
  selector: 'app-asset-reporting',
  imports: [NavBarComponent, NavBarMainComponent, CanvasJSAngularChartsModule],
  templateUrl: './asset-reporting.component.html',
  styleUrl: './asset-reporting.component.css',
})
export class AssetReportingComponent {
  chartOptions = {
    animationEnabled: true,
    title: {
      text: '',
    },
    legend: {
      // Customizing the legend marker shape
      // You can use "square", "circle", "triangle", "cross", "star"
      markerSize: 20, // Adjust the size of the legend marker
      fontSize: 14, // Adjust the font size of the legend text
      fontFamily: 'Varela', // Customize the font family
      itemWidth: 100, // Control the width of each legend item
      horizontalAlign: 'center',
      verticalAlign: 'bottom',
    },
    data: [
      {
        type: 'pie',
        // radius: '90%',
        legendMarkerType: 'square',
        showInLegend: true,
        explodeOnClick: true,
        indexLabelFontColor: '#fefefe',
        indexLabelFontFamily: 'Varela',
        indexLabelFontSize: '20',
        dataLabelPosition: 'center',
        dataPoints: [
          {
            y: 60,
            name: 'Asset Idle',
            color: '#27AE60',
          },
          { y: 31, name: 'Ouccilpt', color: '#2D9CDB' },
          { y: 9, name: 'Lost', color: '#EB5757' },
        ],
        dataLabel: true,
        toolTipContent: '{name}: <strong>{y}%</strong>',
        indexLabel: '{y}%',
        indexLabelPlacement: 'inside',
      },
    ],
  };

  barChartOptions = {
    title: {
      text: 'TOP Total Asset Delivery per Site',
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
          { x: 1, y: 540, label: 'Site A' },
          { x: 2, y: 1230, label: 'Site B' },
          { x: 3, y: 970, label: 'Site C' },
          { x: 4, y: 1067, label: 'Site D' },
          { x: 5, y: 1103, label: 'Site E' },
          { x: 6, y: 320, label: 'Site F' },
          { x: 7, y: 200, label: 'Site G' },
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
