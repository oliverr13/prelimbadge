import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {

  onLearnMore() {
    alert('Learn more clicked!');
  }

  onFreeGift() {
    alert('Free gift requested!');
  }

}
