import { Component } from '@angular/core';
import { LandingTemplateComponent } from '../../templates/landing-template/landing-template.component';
import { HeroOrganismComponent } from '../../organisms/hero-organism/hero-organism.component';
import { MarqueeOrganismComponent } from '../../organisms/marquee-organism/marquee-organism.component';
import { StatsOrganismComponent } from '../../organisms/stats-organism/stats-organism.component';
import { AboutOrganismComponent } from '../../organisms/about-organism/about-organism.component';
import { ProgramsOrganismComponent } from '../../organisms/programs-organism/programs-organism.component';
import { TrainersOrganismComponent } from '../../organisms/trainers-organism/trainers-organism.component';
import { PricingOrganismComponent } from '../../organisms/pricing-organism/pricing-organism.component';
import { ScheduleOrganismComponent } from '../../organisms/schedule-organism/schedule-organism.component';
import { TestimonialsOrganismComponent } from '../../organisms/testimonials-organism/testimonials-organism.component';
import { CtaOrganismComponent } from '../../organisms/cta-organism/cta-organism.component';

/**
 * PÁGINA · Home. Compone los organismos dentro del template de landing.
 */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    LandingTemplateComponent,
    HeroOrganismComponent,
    MarqueeOrganismComponent,
    StatsOrganismComponent,
    AboutOrganismComponent,
    ProgramsOrganismComponent,
    TrainersOrganismComponent,
    PricingOrganismComponent,
    ScheduleOrganismComponent,
    TestimonialsOrganismComponent,
    CtaOrganismComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {}
