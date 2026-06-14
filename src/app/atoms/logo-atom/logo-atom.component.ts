import { Component, Input } from '@angular/core';

/** ÁTOMO · Marca / logotipo del gimnasio. */
@Component({
  selector: 'app-logo-atom',
  standalone: true,
  templateUrl: './logo-atom.component.html',
  styleUrl: './logo-atom.component.scss',
})
export class LogoAtomComponent {
  @Input() href = '#top';
}
