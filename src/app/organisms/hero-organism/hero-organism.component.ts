import { Component } from '@angular/core';
import { KickerAtomComponent } from '../../atoms/kicker-atom/kicker-atom.component';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';
import { IconBadgeAtomComponent } from '../../atoms/icon-badge-atom/icon-badge-atom.component';

/** ORGANISMO · Sección hero principal. */
@Component({
  selector: 'app-hero-organism',
  standalone: true,
  imports: [KickerAtomComponent, ButtonAtomComponent, IconBadgeAtomComponent],
  templateUrl: './hero-organism.component.html',
  styleUrl: './hero-organism.component.scss',
})
export class HeroOrganismComponent {}
