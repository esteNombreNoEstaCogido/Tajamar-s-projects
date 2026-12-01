import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-tamanio',
  styleUrl: './tamanio.css',
  templateUrl: './tamanio.html',
})
export class Tamanio {
  tamano = 0
}
