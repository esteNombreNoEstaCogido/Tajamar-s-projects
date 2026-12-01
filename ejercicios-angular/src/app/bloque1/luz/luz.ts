import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-luz',
  styleUrl: './luz.css',
  templateUrl: './luz.html',
})
export class Luz {
  encendida = false

  alternarLuz(){
    this.encendida = !this.encendida
  }

}
