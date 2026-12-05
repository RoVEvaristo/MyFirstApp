import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  // @if
  showProjects = true;

  // @for (personalized projects)
  projects = [
    { name: 'Orderly Food-Ordering Web App', tech: 'React, Node.js, MongoDB' },
    { name: 'Atlantica Oyster Bar Website', tech: 'PHP' },
    { name: 'Tri2GO Tricyle Booking App', tech: 'PHP, JavaScript' },
    { name: 'Rockstar Records Studio Website', tech: 'HTML & CSS' },
  ];

  // @switch
  selectedLevel = 'All';

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter((item) => item.level === this.selectedLevel);
  }
}