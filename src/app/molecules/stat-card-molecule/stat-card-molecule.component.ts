import { Component, Input } from '@angular/core';
import { CountUpDirective } from '../../shared/count-up.directive';

/** MOLÉCULA · Tarjeta de estadística con contador animado. */
@Component({
  selector: 'app-stat-card-molecule',
  standalone: true,
  imports: [CountUpDirective],
  templateUrl: './stat-card-molecule.component.html',
  styleUrl: './stat-card-molecule.component.scss',
})
export class StatCardMoleculeComponent {
  @Input() value = 0;
  @Input() suffix = '';
  @Input() prefix = '';
  @Input() label = '';
}
