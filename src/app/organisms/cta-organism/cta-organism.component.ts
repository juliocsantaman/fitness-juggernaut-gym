import { Component } from '@angular/core';
import { KickerAtomComponent } from '../../atoms/kicker-atom/kicker-atom.component';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Llamada a la acción final. */
@Component({
  selector: 'app-cta-organism',
  standalone: true,
  imports: [KickerAtomComponent, ButtonAtomComponent, RevealDirective],
  templateUrl: './cta-organism.component.html',
  styleUrl: './cta-organism.component.scss',
})
export class CtaOrganismComponent {}
