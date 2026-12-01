import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-semaforo',
  imports: [NgClass],
  templateUrl: './semaforo.html',
  styleUrl: './semaforo.css',
})
export class Semaforo {
  estado: 'activo' | 'pendiente' | 'error' = 'pendiente';

  cambiarEstado(nuevoEstado: 'activo' | 'pendiente' | 'error') {
    this.estado = nuevoEstado;
  }
}