import { Component } from '@angular/core';
import { HomePageComponent } from './pages/home-page/home-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HomePageComponent],
  template: `<app-home-page />`,
})
export class App {}
