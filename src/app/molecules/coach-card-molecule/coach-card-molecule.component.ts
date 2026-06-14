import { Component, Input } from '@angular/core';
import { SocialLinkAtomComponent } from '../../atoms/social-link-atom/social-link-atom.component';

export interface Coach {
  name: string;
  role: string;
  emoji: string;
}

/** MOLÉCULA · Tarjeta de coach / entrenador. */
@Component({
  selector: 'app-coach-card-molecule',
  standalone: true,
  imports: [SocialLinkAtomComponent],
  templateUrl: './coach-card-molecule.component.html',
  styleUrl: './coach-card-molecule.component.scss',
})
export class CoachCardMoleculeComponent {
  @Input({ required: true }) coach!: Coach;
}
