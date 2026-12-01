import { Component } from '@angular/core';
import { NgClass } from '../../../../node_modules/@angular/common/types/_common_module-chunk';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-espejo',
  styleUrl: './espejo.css',
  templateUrl: './espejo.html',
})
export class Espejo {

  texto = 'hola k ase';

  borrar(){
    this.texto=''
  }


}


