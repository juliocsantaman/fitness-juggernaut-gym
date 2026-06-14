import { Component } from '@angular/core';
import { SectionHeaderMoleculeComponent } from '../../molecules/section-header-molecule/section-header-molecule.component';
import {
  CoachCardMoleculeComponent,
  Coach,
} from '../../molecules/coach-card-molecule/coach-card-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Sección de coaches. */
@Component({
  selector: 'app-trainers-organism',
  standalone: true,
  imports: [SectionHeaderMoleculeComponent, CoachCardMoleculeComponent, RevealDirective],
  templateUrl: './trainers-organism.component.html',
  styleUrl: './trainers-organism.component.scss',
})
export class TrainersOrganismComponent {
  coaches: Coach[] = [
    { name: 'Marco Rivas', role: 'Head Coach · Fuerza', emoji: '🧔🏽' },
    { name: 'Elena Cruz', role: 'HIIT & Cardio', emoji: '👩🏻‍🦱' },
    { name: 'Diego Soto', role: 'Boxeo & Kickboxing', emoji: '🥊' },
    { name: 'Sara Núñez', role: 'Yoga & Movilidad', emoji: '🧘🏽‍♀️' },
  ];
}
