import { Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * ÁTOMO · Botón / enlace de acción.
 * Si recibe `href` renderiza un <a>, si no, un <button>.
 */
@Component({
  selector: 'app-button-atom',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './button-atom.component.html',
  styleUrl: './button-atom.component.scss',
  host: { '[class.full]': 'full' },
})
export class ButtonAtomComponent {
  @Input() variant: 'primary' | 'ember' | 'ghost' | 'ink' = 'primary';
  @Input() size: 'md' | 'lg' = 'md';
  @Input() href?: string;
  @Input() type: 'button' | 'submit' = 'button';
  @Input() full = false;

  get cls(): string {
    return ['btn', `btn--${this.variant}`, this.size === 'lg' ? 'btn--lg' : '']
      .filter(Boolean)
      .join(' ');
  }
}
