import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile-card',
  styleUrl: './profile-card.css',
  templateUrl: './profile-card.html',
})
export class ProfileCard {
  cardTitle = 'A Little About Me';
  description = 'I am a SOC student at Holy Angel University currently studying Angular. I am an aspiring web developer from San Fernando City, Pampanga.';
}
