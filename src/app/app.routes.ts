import { Routes } from '@angular/router';
import { AboutPage } from './about';
import { ContactPage } from './contact';
import { HomePage } from './home';
import { DistrictDetailsComponent } from './district-details';

export const routes: Routes = [
	{ path: '', component: HomePage },
	{ path: 'about', component: AboutPage },
	{ path: 'contact', component: ContactPage },
	{ path: 'district/:name', component: DistrictDetailsComponent }
];
