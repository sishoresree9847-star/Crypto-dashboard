import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import type { ChartOptions, ChartData } from 'chart.js';

@Component({
  selector: 'app-barchart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './barchart.html',
  styleUrls: ['./barchart.css']
})
export class BarChartComponent {
  // typed as the literal 'bar' to match ChartData<'bar'> / ChartOptions<'bar'>
  public barChartType: 'bar' = 'bar';

  public barChartData: ChartData<'bar'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Revenue',
        data: [45, 60, 75, 50, 90],
        // Chart.js accepts a single string or array of strings for backgroundColor.
        backgroundColor: '#5b9df9',
        borderRadius: 10,
        barThickness: 40
      }
    ]
  };

  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    scales: {
      x: { ticks: { color: '#555' } },
      y: { ticks: { color: '#555' }, beginAtZero: true }
    }
  };
}
