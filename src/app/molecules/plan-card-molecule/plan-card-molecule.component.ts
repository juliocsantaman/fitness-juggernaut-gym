import { Component, Input } from '@angular/core';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';

export interface Plan {
  name: string;
  price: string;
  period: string;
  feats: { text: string; on: boolean }[];
  featured?: boolean;
  cta: string;
}

/** MOLÉCULA · Tarjeta de plan / membresía. */
@Component({
  selector: 'app-plan-card-molecule',
  standalone: true,
  imports: [ButtonAtomComponent],
  templateUrl: './plan-card-molecule.component.html',
  styleUrl: './plan-card-molecule.component.scss',
})
export class PlanCardMoleculeComponent {
  @Input({ required: true }) plan!: Plan;
}
