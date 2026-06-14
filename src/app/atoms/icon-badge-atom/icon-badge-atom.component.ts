import { Component, Input } from '@angular/core';

/** ÁTOMO · Insignia flotante con icono (usada en el hero). */
@Component({
  selector: 'app-icon-badge-atom',
  standalone: true,
  templateUrl: './icon-badge-atom.component.html',
  styleUrl: './icon-badge-atom.component.scss',
})
export class IconBadgeAtomComponent {
  @Input() icon = '⭐';
  /** Clase de posición, ej. 'hero__badge--1'. */
  @Input() modifier = '';
}
