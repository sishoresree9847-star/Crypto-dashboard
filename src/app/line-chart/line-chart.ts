import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-line-chart',
   standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.css',
  
})

export class LineChart {

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May' ],
    datasets: [
      {
        label: 'Profit',
        data: [64, 59, 80, 81, 56],
        tension: 0.4,
        borderColor: 'white',
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,    // ← line width 4px
        fill: true
      }
    ]
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    scales: {
      x: {
        ticks: {
          color: '#000000ff',   // label color
        }
      },
      y: {
        ticks: {
          color: '#070707ff',   // label color
        }
      }
    }
  };

}



  
