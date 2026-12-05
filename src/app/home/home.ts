import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  fullName = 'Rainier Rowan D. Evaristo';
  location = 'San Fernando City, Pampanga';
  email = 'dizonrr478@gmail.com';
  phone = '0960 567 9904';

  profile =
    'I am a student studying in web development with competency in using HTML, CSS, Java, JavaScript, node.js, Python, and PHP web programming languages.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'node.js',
    'Python',
    'Java',
    'PHP',
    'Angular',
  ];

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
  ];

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}