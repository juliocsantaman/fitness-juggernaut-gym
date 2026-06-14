import { Component } from '@angular/core';
import { LogoAtomComponent } from '../../atoms/logo-atom/logo-atom.component';
import { SocialLinkAtomComponent } from '../../atoms/social-link-atom/social-link-atom.component';
import { FooterColumnMoleculeComponent } from '../../molecules/footer-column-molecule/footer-column-molecule.component';
import { NewsletterFormMoleculeComponent } from '../../molecules/newsletter-form-molecule/newsletter-form-molecule.component';

/** ORGANISMO · Pie de página. */
@Component({
  selector: 'app-footer-organism',
  standalone: true,
  imports: [
    LogoAtomComponent,
    SocialLinkAtomComponent,
    FooterColumnMoleculeComponent,
    NewsletterFormMoleculeComponent,
  ],
  templateUrl: './footer-organism.component.html',
  styleUrl: './footer-organism.component.scss',
})
export class FooterOrganismComponent {
  year = new Date().getFullYear();
}
