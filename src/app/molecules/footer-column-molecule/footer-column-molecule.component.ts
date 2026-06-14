import { Component, Input } from '@angular/core';

/** MOLÉCULA · Columna de enlaces del footer. */
@Component({
  selector: 'app-footer-column-molecule',
  standalone: true,
  templateUrl: './footer-column-molecule.component.html',
  styleUrl: './footer-column-molecule.component.scss',
})
export class FooterColumnMoleculeComponent {
  @Input() title = '';
}
