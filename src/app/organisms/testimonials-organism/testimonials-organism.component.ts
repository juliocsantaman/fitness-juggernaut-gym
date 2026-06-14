import { Component } from '@angular/core';
import { SectionHeaderMoleculeComponent } from '../../molecules/section-header-molecule/section-header-molecule.component';
import {
  QuoteCardMoleculeComponent,
  Testimonial,
} from '../../molecules/quote-card-molecule/quote-card-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Sección de testimonios. */
@Component({
  selector: 'app-testimonials-organism',
  standalone: true,
  imports: [SectionHeaderMoleculeComponent, QuoteCardMoleculeComponent, RevealDirective],
  templateUrl: './testimonials-organism.component.html',
  styleUrl: './testimonials-organism.component.scss',
})
export class TestimonialsOrganismComponent {
  testimonials: Testimonial[] = [
    { text: 'Bajé 12 kg en 4 meses y nunca me había sentido tan fuerte. Los coaches son otro nivel, te exigen pero te cuidan.', name: 'Andrea M.', detail: 'Miembro desde 2022', initials: 'AM' },
    { text: 'El ambiente es brutal. Vienes con pereza y sales con energía para todo el día. La mejor decisión que tomé este año.', name: 'Carlos P.', detail: 'Plan Beast', initials: 'CP' },
    { text: 'Probé otros gyms pero ninguno como Juggernaut. El seguimiento personalizado marcó la diferencia en mis resultados.', name: 'Luisa R.', detail: 'Plan Juggernaut', initials: 'LR' },
  ];
}
