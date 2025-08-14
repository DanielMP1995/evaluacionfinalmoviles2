import { Component } from '@angular/core';
import { LoginComponent } from '../../componentes/login/login.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginComponent],
  templateUrl: '../login/login.component.html'
})
export class LoginPageComponent {}
