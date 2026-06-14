import { Component, Input } from '@angular/core';

export interface Program {
  icon: string;
  title: string;
  desc: string;
  tag: string;
  color: string;
}

/** MOLÉCULA · Tarjeta de programa / disciplina. */
@Component({
  selector: 'app-program-card-molecule',
  standalone: true,
  templateUrl: './program-card-molecule.component.html',
  styleUrl: './program-card-molecule.component.scss',
})
export class ProgramCardMoleculeComponent {
  @Input({ required: true }) program!: Program;
  @Input() index = 0;
}
