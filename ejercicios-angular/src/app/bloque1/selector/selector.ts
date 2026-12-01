import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-selector',
  styleUrl: './selector.css',
  templateUrl: './selector.html',
})
export class Selector {

  colorElegido = '#0d6efd'
}
