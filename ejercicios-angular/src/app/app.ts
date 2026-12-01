import { Component, signal } from '@angular/core';
import { Trenes } from './trenes/trenes';

@Component({
  imports: [Trenes],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ejercicios-angular');
}
