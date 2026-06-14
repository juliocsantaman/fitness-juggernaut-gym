import { Component, Input } from '@angular/core';

/** ÁTOMO · Eyebrow / antetítulo de sección. */
@Component({
  selector: 'app-kicker-atom',
  standalone: true,
  templateUrl: './kicker-atom.component.html',
  styleUrl: './kicker-atom.component.scss',
})
export class KickerAtomComponent {
  /** Color opcional (ej. para fondos claros). */
  @Input() color?: string;
}
