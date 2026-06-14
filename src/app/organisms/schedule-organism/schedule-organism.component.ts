import { Component } from '@angular/core';
import { SectionHeaderMoleculeComponent } from '../../molecules/section-header-molecule/section-header-molecule.component';
import { RevealDirective } from '../../shared/reveal.directive';

interface Cell { name: string; type: string; }

/** ORGANISMO · Horario semanal de clases. */
@Component({
  selector: 'app-schedule-organism',
  standalone: true,
  imports: [SectionHeaderMoleculeComponent, RevealDirective],
  templateUrl: './schedule-organism.component.html',
  styleUrl: './schedule-organism.component.scss',
})
export class ScheduleOrganismComponent {
  days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  private h = (name: string, type: string): Cell => ({ name, type });

  rows: { time: string; cells: (Cell | null)[] }[] = [
    { time: '07:00', cells: [this.h('HIIT', 'hiit'), this.h('Fuerza', 'str'), this.h('HIIT', 'hiit'), this.h('Fuerza', 'str'), this.h('HIIT', 'hiit'), this.h('Funcional', 'box')] },
    { time: '09:00', cells: [this.h('Yoga', 'yoga'), this.h('Boxeo', 'box'), this.h('Yoga', 'yoga'), this.h('Boxeo', 'box'), this.h('Yoga', 'yoga'), this.h('Boxeo', 'box')] },
    { time: '12:00', cells: [this.h('Fuerza', 'str'), null, this.h('Funcional', 'box'), null, this.h('Fuerza', 'str'), this.h('Yoga', 'yoga')] },
    { time: '18:00', cells: [this.h('Boxeo', 'box'), this.h('HIIT', 'hiit'), this.h('Fuerza', 'str'), this.h('HIIT', 'hiit'), this.h('Boxeo', 'box'), null] },
    { time: '20:00', cells: [this.h('Funcional', 'box'), this.h('Yoga', 'yoga'), this.h('Boxeo', 'box'), this.h('Fuerza', 'str'), this.h('Funcional', 'box'), null] },
  ];
}
