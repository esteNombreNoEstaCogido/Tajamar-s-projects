import { Component } from '@angular/core';

@Component({
  selector: 'app-control-acceso',
  imports: [],
  templateUrl: './control-acceso.html',
  styleUrl: './control-acceso.css',
})
export class ControlAcceso {
  estaLogueado = false;

  alternarSesion() {
    this.estaLogueado = !this.estaLogueado;
  }
}
