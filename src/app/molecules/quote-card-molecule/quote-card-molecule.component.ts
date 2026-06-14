import { Component, Input } from '@angular/core';

export interface Testimonial {
  text: string;
  name: string;
  detail: string;
  initials: string;
}

/** MOLÉCULA · Tarjeta de testimonio. */
@Component({
  selector: 'app-quote-card-molecule',
  standalone: true,
  templateUrl: './quote-card-molecule.component.html',
  styleUrl: './quote-card-molecule.component.scss',
})
export class QuoteCardMoleculeComponent {
  @Input({ required: true }) quote!: Testimonial;
}
