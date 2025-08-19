
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from './home';
import { AboutPage } from './about';
import { ContactPage } from './contact';
import { NavbarComponent } from './navbar';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [RouterOutlet, HomePage, AboutPage, ContactPage, NavbarComponent]
})
export class AppComponent {}
