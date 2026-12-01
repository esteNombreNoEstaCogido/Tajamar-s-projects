import { Component } from '@angular/core';

@Component({
  selector: 'app-lista-tareas',
  imports: [],
  templateUrl: './lista-tareas.html',
  styleUrl: './lista-tareas.css',
})
export class ListaTareas {
  tareas: string[] = ['Estudiar Angular', 'Hacer ejercicios', 'Descansar'];

  vaciarLista() {
    this.tareas = [];
  }
}