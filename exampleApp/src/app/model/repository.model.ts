import { Injectable, signal } from '@angular/core';
import {
  Observable,
  map,
  shareReplay,
  switchMap,
  take,
  tap
} from 'rxjs';
import { Message } from '../messages/message.model';
import { MessageService } from '../messages/message.service';
import { Product, ProductId } from './product.model';
import { RestDataSource } from './rest.datasource';

@Injectable({
  providedIn: 'root'
})
export class Model {
  // Signal reactivo que vuelve a renderizar la tabla tras cada operacion.
  // [MODEL - SIGNAL] Estado reactivo de los productos.
  private readonly products = signal<Product[]>([]);
  // [MODEL - CARGA ASINCRONA] Carga inicial compartida por los componentes.
  private readonly loadProducts: Observable<Product[]>;
  private locator = (product: Product, id: ProductId) =>
    product.id === id;

  constructor(
    private dataSource: RestDataSource,
    private messageService: MessageService
  ) {
    // Se comparte una sola carga inicial entre todos los componentes.
    this.loadProducts = this.dataSource.getData().pipe(
      tap(data => this.products.set(data)),
      shareReplay({ bufferSize: 1, refCount: false })
    );

    this.loadProducts.subscribe({
      error: error => {
        console.error('Error loading products', error);
        this.messageService.reportMessage(
          new Message('Unable to load products', true)
        );
      }
    });
  }

  getProducts(): Product[] {
    return this.products();
  }

  getProduct(id: ProductId): Product | undefined {
    return this.products().find(product =>
      this.locator(product, id));
  }

  getProductWhenReady(id: string): Observable<Product | undefined> {
    // [ROUTING - CARGA DEL PRODUCTO] Busca el producto despues de cargar la lista.
    return this.loadProducts.pipe(
      take(1),
      map(products => products.find(product => String(product.id) === id))
    );
  }

  getNextProductId(id?: ProductId): Observable<ProductId> {
    // [NAVEGACION PREVIOUS/NEXT - NEXT] Devuelve el siguiente ID circular.
    return this.loadProducts.pipe(
      take(1),
      map(() => {
        const products = this.products();
        const index = products.findIndex(product =>
          this.locator(product, id ?? 0));
        return index > -1
          ? products[(index + 1) % products.length].id ?? 0
          : id ?? 0;
      })
    );
  }

  getPreviousProductId(id?: ProductId): Observable<ProductId> {
    // [NAVEGACION PREVIOUS/NEXT - PREVIOUS] Devuelve el anterior ID circular.
    return this.loadProducts.pipe(
      take(1),
      map(() => {
        const products = this.products();
        const index = products.findIndex(product =>
          this.locator(product, id ?? 0));
        return index > -1
          ? products[index > 0 ? index - 1 : products.length - 1].id ?? 0
          : id ?? 0;
      })
    );
  }

  saveProduct(product: Product): Observable<Product> {
    // [CRUD - SAVE] Crea o actualiza segun exista el ID.
    // take espera una carga inicial y switchMap inicia la operacion REST.
    if (product.id == null || product.id === 0) {
      return this.loadProducts.pipe(
        take(1),
        switchMap(() => this.dataSource.saveProduct(product)),
        tap(saved => this.products.update(products =>
          [...products, saved]))
      );
    }

    const id = product.id;
    return this.loadProducts.pipe(
      take(1),
      switchMap(() => this.dataSource.updateProduct(product)),
      tap(saved => this.products.update(products =>
        products.map(p => this.locator(p, id) ? saved : p)))
    );
  }

  deleteProduct(id: ProductId): Observable<void> {
    return this.loadProducts.pipe(
      take(1),
      switchMap(() => this.dataSource.deleteProduct(id)),
      tap(() => this.products.update(products =>
        products.filter(p => !this.locator(p, id)))),
      map(() => undefined)
    );
  }
}
