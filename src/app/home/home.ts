import { Component } from '@angular/core';

// Import standalone components
import { LineChart } from '../line-chart/line-chart';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    LineChart,         // charts
    Navbar ,  // navbar added here
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home { }
