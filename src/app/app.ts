import { ProfileCard } from './profile-card/profile-card';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, ProfileCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  fullName = 'Rainier Rowan D. Evaristo';
  location = 'San Fernando City, Pampanga';
  email = 'dizonrr478@gmail.com';
  phone = '0960 567 9904';

  profile = 'I am a student studying in web development with competency in using HTML, CSS, Java, JavaScript, node.js, Python, and PHP web programming languages.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'node.js',
    'Python',
    'Java',
    'PHP'

  ];

  message = 'Welcome to my profile!';
  clickCount = 0;

  showMessage() {
    this.clickCount++;
    this.message = `You clicked the button ${this.clickCount} time(s).`;
  }
}
