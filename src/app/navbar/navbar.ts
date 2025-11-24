import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  constructor(private router: Router) {}

  logout() {
    // Optional: clear storage or token
    localStorage.clear();

    // Navigate to login page
    this.router.navigate(['/login']);
   
}
 analytics() 
 {
    this.router.navigate(['/analytics']);
  }

  // referals()
  // {
  //   this.router.navigate(['/referals']);
  // }
  ewallet()
    {
      this.router.navigate(['/ewallet']);
    }
  settings()
  {
    this.router.navigate(['/settings']);
  }
  home()
  {
    this.router.navigate(['/home']);
  }
}


