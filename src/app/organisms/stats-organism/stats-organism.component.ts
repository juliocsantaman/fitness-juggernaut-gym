import { Component } from '@angular/core';
import { StatCardMoleculeComponent } from '../../molecules/stat-card-molecule/stat-card-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Franja de estadísticas. */
@Component({
  selector: 'app-stats-organism',
  standalone: true,
  imports: [StatCardMoleculeComponent, RevealDirective],
  templateUrl: './stats-organism.component.html',
  styleUrl: './stats-organism.component.scss',
})
export class StatsOrganismComponent {
  stats = [
    { value: 5200, suffix: '+', prefix: '', label: 'Miembros felices' },
    { value: 42, suffix: '', prefix: '', label: 'Clases por semana' },
    { value: 18, suffix: '', prefix: '', label: 'Coaches de élite' },
    { value: 98, suffix: '%', prefix: '', label: 'Renuevan membresía' },
  ];
}
