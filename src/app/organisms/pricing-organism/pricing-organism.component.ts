import { Component } from '@angular/core';
import { SectionHeaderMoleculeComponent } from '../../molecules/section-header-molecule/section-header-molecule.component';
import {
  PlanCardMoleculeComponent,
  Plan,
} from '../../molecules/plan-card-molecule/plan-card-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Sección de planes con separadores de onda SVG. */
@Component({
  selector: 'app-pricing-organism',
  standalone: true,
  imports: [SectionHeaderMoleculeComponent, PlanCardMoleculeComponent, RevealDirective],
  templateUrl: './pricing-organism.component.html',
  styleUrl: './pricing-organism.component.scss',
})
export class PricingOrganismComponent {
  plans: Plan[] = [
    {
      name: 'Starter', price: '$29', period: 'mes', cta: 'Empezar',
      feats: [
        { text: 'Acceso a sala de pesas', on: true },
        { text: 'Vestuarios y duchas', on: true },
        { text: 'App de seguimiento', on: true },
        { text: 'Clases grupales', on: false },
        { text: 'Personal trainer', on: false },
      ],
    },
    {
      name: 'Beast', price: '$49', period: 'mes', featured: true, cta: 'Únete ahora',
      feats: [
        { text: 'Todo lo de Starter', on: true },
        { text: 'Clases grupales ilimitadas', on: true },
        { text: 'Acceso 24/7', on: true },
        { text: 'Plan de nutrición', on: true },
        { text: 'Personal trainer', on: false },
      ],
    },
    {
      name: 'Juggernaut', price: '$89', period: 'mes', cta: 'Hazte imparable',
      feats: [
        { text: 'Todo lo de Beast', on: true },
        { text: '4 sesiones 1:1 al mes', on: true },
        { text: 'Evaluación física mensual', on: true },
        { text: 'Acceso a zona recovery', on: true },
        { text: 'Invitado gratis cada semana', on: true },
      ],
    },
  ];
}
