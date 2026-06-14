import { Component } from '@angular/core';
import { KickerAtomComponent } from '../../atoms/kicker-atom/kicker-atom.component';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Sección "Nosotros" con separación diagonal. */
@Component({
  selector: 'app-about-organism',
  standalone: true,
  imports: [KickerAtomComponent, ButtonAtomComponent, RevealDirective],
  templateUrl: './about-organism.component.html',
  styleUrl: './about-organism.component.scss',
})
export class AboutOrganismComponent {
  bullets = [
    '<strong>Planes 100% personalizados</strong> según tu objetivo y nivel.',
    '<strong>Tecnología de seguimiento</strong> para medir cada progreso.',
    '<strong>Nutrición integrada</strong> con asesoría de especialistas.',
    '<strong>Comunidad imparable</strong> que te empuja a no rendirte.',
  ];
}
