import { Routes } from '@angular/router';
import { ProductFormComponent } from './core/product-form/product-form';
import { ProductTableComponent } from './core/product-table/product-table';

export const routes: Routes = [
  // [ROUTING - CONFIGURACION] mode e id permiten crear o editar un producto.
  // El mismo formulario sirve para crear y editar; mode e id vienen de la URL.
  { path: 'form/:mode/:id', component: ProductFormComponent },
  { path: 'form/:mode', component: ProductFormComponent },
  { path: '', component: ProductTableComponent },
  { path: '**', redirectTo: '' }
];
