import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

interface District {
  name: string;
  image: string;
  info: string;
}

const DISTRICTS: District[] = [
  {
    name: 'Thiruvananthapuram',
    image: 'https://i.pinimg.com/736x/a2/a5/1b/a2a51bec31c04413ceed160f1af75c90.jpg',
    info: 'Capital city, famous for beaches and temples.'
  },
  {
    name: 'Kollam',
    image: 'https://i.pinimg.com/1200x/11/f6/da/11f6daa87dbdb7f06d02b841123055fa.jpg',
    info: 'Known for backwaters and cashew industry.'
  },
  {
    name: 'Pathanamthitta',
    image: 'https://i.pinimg.com/1200x/b4/9b/a6/b49ba6612b9ca827796160925f3e2e58.jpg',
    info: 'Pilgrimage center, Sabarimala temple.'
  },
  {
    name: 'Alappuzha',
    image: 'https://i.pinimg.com/736x/95/1f/58/951f58841a18d08b4ef96cfba5e45558.jpg',
    info: 'Backwaters and houseboats.'
  },
  {
    name: 'Kottayam',
    image: 'https://i.pinimg.com/736x/58/e6/fe/58e6fea393c3c54fb419179eb21478d4.jpg',
    info: 'Land of letters, lakes, latex.'
  },
  {
    name: 'Idukki',
    image: 'https://i.pinimg.com/1200x/be/49/ee/be49eee1f9e1a58adc94346cd51d9e41.jpg',
    info: 'Hill station, wildlife sanctuaries.'
  },
  {
    name: 'Ernakulam',
    image: 'https://i.pinimg.com/1200x/aa/9a/d1/aa9ad157c6dbdc3d9a9cc08f7f53d495.jpg',
    info: 'Commercial capital, Kochi city.'
  },
  {
    name: 'Thrissur',
    image: 'https://i.pinimg.com/736x/f0/ea/15/f0ea1577c5faaa21c7b68bfbf067eb96.jpg',
    info: 'Cultural capital, Thrissur Pooram.'
  },
  {
    name: 'Palakkad',
    image: 'https://i.pinimg.com/736x/55/99/7a/55997a48520f04b7d0b8dc6d477d11aa.jpg',
    info: 'Gateway to Kerala, Palakkad Fort.'
  },
  {
    name: 'Malappuram',
    image: 'https://i.pinimg.com/1200x/55/c0/b8/55c0b8e6a88cc306934f1b3c26220e01.jpg',
    info: 'Rich heritage and history.'
  },
  {
    name: 'Kozhikode',
    image: 'https://i.pinimg.com/1200x/d0/e8/7c/d0e87cc9bf1179f1a00e3e9812bd36df.jpg',
    info: 'Historic port, food capital.'
  },
  {
    name: 'Wayanad',
    image: 'https://i.pinimg.com/1200x/b2/0c/b4/b20cb4c1afd408990874bd1264982dab.jpg',
    info: 'Hill station, wildlife, Edakkal caves.'
  },
  {
    name: 'Kannur',
    image: 'https://i.pinimg.com/1200x/5b/e3/19/5be3199a7b20d2661ca19470e87dd0c2.jpg',
    info: 'Land of looms and lores.'
  },
  {
    name: 'Kasaragod',
    image: 'https://i.pinimg.com/736x/43/aa/f5/43aaf50ae6cbf6265874edc47ed9109a.jpg',
    info: 'Bekal Fort, beaches.'
  }
];

@Component({
  selector: 'district-cards',
  standalone: true,
  templateUrl: './district-cards.html',
  styleUrls: ['./district-cards.css'],
  imports: [NgFor, RouterLink]
})
export class DistrictCardsComponent {
  districts = DISTRICTS;
}
