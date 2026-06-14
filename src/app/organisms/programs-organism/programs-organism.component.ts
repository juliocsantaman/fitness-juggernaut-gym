import { Component } from '@angular/core';
import { SectionHeaderMoleculeComponent } from '../../molecules/section-header-molecule/section-header-molecule.component';
import {
  ProgramCardMoleculeComponent,
  Program,
} from '../../molecules/program-card-molecule/program-card-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

/** ORGANISMO · Sección de programas / disciplinas. */
@Component({
  selector: 'app-programs-organism',
  standalone: true,
  imports: [SectionHeaderMoleculeComponent, ProgramCardMoleculeComponent, RevealDirective],
  templateUrl: './programs-organism.component.html',
  styleUrl: './programs-organism.component.scss',
})
export class ProgramsOrganismComponent {
  programs: Program[] = [
    { icon: '🔥', title: 'HIIT & Cardio', desc: 'Sesiones explosivas de alta intensidad para incinerar calorías y disparar tu resistencia.', tag: 'Quema hasta 900 kcal', color: '#ff4d17' },
    { icon: '🏋️', title: 'Powerlifting', desc: 'Sentadilla, press de banca y peso muerto con técnica y progresión guiada por expertos.', tag: 'Fuerza máxima', color: '#d8ff3e' },
    { icon: '🥊', title: 'Boxeo & Kickboxing', desc: 'Descarga energía, gana coordinación y un cardio brutal golpeando con técnica real.', tag: 'Potencia & cardio', color: '#7a5bff' },
    { icon: '🤸', title: 'Funcional & CrossFit', desc: 'Movimientos compuestos que entrenan tu cuerpo para la vida y el rendimiento.', tag: 'Cuerpo completo', color: '#2ee6d6' },
    { icon: '🧘', title: 'Yoga & Movilidad', desc: 'Recupera, estira y fortalece tu core mientras reduces el estrés del día a día.', tag: 'Equilibrio & calma', color: '#d8ff3e' },
    { icon: '⚡', title: 'Personal Training', desc: 'Un coach dedicado a ti: plan a medida, seguimiento y resultados acelerados.', tag: '1 a 1 contigo', color: '#ff4d17' },
  ];
}
