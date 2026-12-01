import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-euros',
  imports: [FormsModule],
  templateUrl: './euros.html',
  styleUrl: './euros.css',
})
export class Euros {
  euros = 0;

  reiniciar() {
    this.euros = 0;
  }
}
