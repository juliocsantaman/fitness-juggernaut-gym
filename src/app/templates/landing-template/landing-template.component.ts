import { Component } from '@angular/core';
import { NavbarOrganismComponent } from '../../organisms/navbar-organism/navbar-organism.component';
import { FooterOrganismComponent } from '../../organisms/footer-organism/footer-organism.component';

/**
 * TEMPLATE · Estructura/shell de la landing: navbar + contenido + footer.
 * El contenido (organismos) se inyecta por proyección desde la página.
 */
@Component({
  selector: 'app-landing-template',
  standalone: true,
  imports: [NavbarOrganismComponent, FooterOrganismComponent],
  templateUrl: './landing-template.component.html',
  styleUrl: './landing-template.component.scss',
})
export class LandingTemplateComponent {}
