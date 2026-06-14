import { Component, Input } from '@angular/core';

/** ÁTOMO · Campo de texto. */
@Component({
  selector: 'app-text-input-atom',
  standalone: true,
  templateUrl: './text-input-atom.component.html',
  styleUrl: './text-input-atom.component.scss',
})
export class TextInputAtomComponent {
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() ariaLabel = '';
  @Input() required = false;
}
