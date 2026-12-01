import { Component } from '@angular/core';

@Component({
  selector: 'app-progreso',
  imports: [],
  templateUrl: './progreso.html',
  styleUrl: './progreso.css',
})
export class Progreso {
  progreso = 20;

  sumar() {
    if (this.progreso < 100) {
      this.progreso += 10;
    }
  }

  restar() {
    if (this.progreso > 0) {
      this.progreso -= 10;
    }
  }
}
