import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-producto',
  styleUrl: './producto.css',
  templateUrl: './producto.html',
})
export class Producto {
  nombre = 'Teclado mecánico';
  precio = 200;
  imagenUrl = 'https://via.placeholder.com/150';
  agotado = false;
  
}
