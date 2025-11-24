import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { LineChart } from '../line-chart/line-chart';
import { BarChartComponent } from '../barchart/barchart';

@Component({
  selector: 'app-analytics',
  imports: [
    BarChartComponent,
     Navbar,   // navbar added here
  ],
  templateUrl: './analytics.html',
  styleUrl: './analytics.css',
})
export class Analytics 
{

}
