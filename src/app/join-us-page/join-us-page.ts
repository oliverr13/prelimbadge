import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join-us-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './join-us-page.html',
  styleUrl: './join-us-page.css',
})
export class JoinUsPage {

  firstName = '';
  lastName = '';
  email = '';
  institution = '';

}
