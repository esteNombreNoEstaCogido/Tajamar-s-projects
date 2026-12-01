import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-terminos',
  imports: [FormsModule],
  templateUrl: './terminos.html',
  styleUrl: './terminos.css',
})
export class Terminos {
  aceptaTerminos = false;
}