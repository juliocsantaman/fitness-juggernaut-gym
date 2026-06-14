import { Component } from '@angular/core';
import { TextInputAtomComponent } from '../../atoms/text-input-atom/text-input-atom.component';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';

/** MOLÉCULA · Formulario de newsletter = input (átomo) + botón (átomo). */
@Component({
  selector: 'app-newsletter-form-molecule',
  standalone: true,
  imports: [TextInputAtomComponent, ButtonAtomComponent],
  templateUrl: './newsletter-form-molecule.component.html',
  styleUrl: './newsletter-form-molecule.component.scss',
})
export class NewsletterFormMoleculeComponent {}
