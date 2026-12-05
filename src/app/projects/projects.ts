import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  projects = input.required<string[]>();
  projectSelected = output<string>();

  selectProject(project: string) {
    this.projectSelected.emit(project);
  }
}