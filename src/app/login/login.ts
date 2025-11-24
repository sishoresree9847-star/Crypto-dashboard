import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  // 🔐 Frontend-only hard-coded credentials
  private readonly correctEmail = 'test@gmail.com';
  private readonly correctPassword = '123456';

  constructor(private router: Router) {}

  home(email: string, password: string, event?: Event) {
    // stop form from reloading page
    if (event) {
      event.preventDefault();
    }

    if (email === this.correctEmail && password === this.correctPassword) {
      alert('Login successful ✅');
      this.router.navigate(['/home']);
    } else {
      alert('Invalid email or password ❌');
    }
  }
}
