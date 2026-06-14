import { Component, HostListener, signal } from '@angular/core';
import { LogoAtomComponent } from '../../atoms/logo-atom/logo-atom.component';
import { ButtonAtomComponent } from '../../atoms/button-atom/button-atom.component';

/** ORGANISMO · Barra de navegación fija. */
@Component({
  selector: 'app-navbar-organism',
  standalone: true,
  imports: [LogoAtomComponent, ButtonAtomComponent],
  templateUrl: './navbar-organism.component.html',
  styleUrl: './navbar-organism.component.scss',
})
export class NavbarOrganismComponent {
  scrolled = signal(false);
  open = signal(false);

  links = [
    { href: '#programas', label: 'Programas' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#coaches', label: 'Coaches' },
    { href: '#planes', label: 'Planes' },
    { href: '#horario', label: 'Horario' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 30);
  }

  toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }
}
