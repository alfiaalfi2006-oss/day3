
import { Component } from '@angular/core';
import { KeralaImagesComponent } from './kerala-images';
import { DistrictCardsComponent } from './district-cards';


@Component({
  selector: 'home-page',
  templateUrl: './home.html',
  standalone: true,
  imports: [KeralaImagesComponent, DistrictCardsComponent]
})
export class HomePage {}
