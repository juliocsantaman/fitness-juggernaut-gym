import { Component, Input } from '@angular/core';
import { KickerAtomComponent } from '../../atoms/kicker-atom/kicker-atom.component';

/**
 * MOLÉCULA · Encabezado de sección = kicker (átomo) + título + lead opcional.
 * El título se proyecta como contenido por defecto; el lead con [lead].
 */
@Component({
  selector: 'app-section-header-molecule',
  standalone: true,
  imports: [KickerAtomComponent],
  templateUrl: './section-header-molecule.component.html',
  styleUrl: './section-header-molecule.component.scss',
})
export class SectionHeaderMoleculeComponent {
  @Input() kicker = '';
  @Input() centered = false;
}
