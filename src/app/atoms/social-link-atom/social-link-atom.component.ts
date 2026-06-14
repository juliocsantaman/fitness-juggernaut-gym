import { Component, Input } from '@angular/core';

/** ÁTOMO · Enlace a red social. La variante define su forma según el contexto. */
@Component({
  selector: 'app-social-link-atom',
  standalone: true,
  templateUrl: './social-link-atom.component.html',
  styleUrl: './social-link-atom.component.scss',
  host: { '[class]': 'variant' },
})
export class SocialLinkAtomComponent {
  @Input() href = '#';
  @Input() label = '';
  /** 'footer' = cuadrado redondeado · 'coach' = círculo volt. */
  @Input() variant: 'footer' | 'coach' = 'footer';
}
