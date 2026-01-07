import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partner-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partner-page.html',
  styleUrl: './partner-page.css',
})
export class PartnerPage {

  partners = [
    {
      company: 'Microsoft',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      level: 'Platinum',
      website: '#'
    },
    {
      company: 'Apple, Inc.',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
      level: 'Gold',
      website: '#'
    },
    {
      company: 'Amazon',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
      level: 'Silver',
      website: '#'
    },
    {
      company: 'Google, Inc.',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
      level: 'Bronze',
      website: '#'
    }
  ];

}
