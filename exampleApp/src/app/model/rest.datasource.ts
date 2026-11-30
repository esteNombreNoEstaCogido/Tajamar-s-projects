import { HttpClient, HttpHeaders } from '@angular/common/http';
import {
  Inject,
  Injectable,
  InjectionToken
} from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { Product, ProductId } from './product.model';

export const REST_URL = new InjectionToken<string>('rest_url');

@Injectable({
  providedIn: 'root'
})
export class RestDataSource {
  constructor(
    private http: HttpClient,
    @Inject(REST_URL) private url: string
  ) {}

  getData(): Observable<Product[]> {
    // [HTTP REST - GET] Obtiene todos los productos.
    return this.sendRequest<Product[]>('GET', this.url);
  }

  saveProduct(product: Product): Observable<Product> {
    // [HTTP REST - POST] Crea un producto nuevo.
    return this.sendRequest<Product>('POST', this.url, product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.sendRequest<Product>(
      'PUT',
      `${this.url}/${encodeURIComponent(String(product.id))}`,
      product
    );
  }

  deleteProduct(id: ProductId): Observable<Product> {
    return this.sendRequest<Product>(
      'DELETE',
      `${this.url}/${encodeURIComponent(String(id))}`
    );
  }

  private sendRequest<T>(
    verb: string,
    url: string,
    body?: Product
  ): Observable<T> {
    // HttpHeaders permite enviar API keys o metadata de la aplicacion.
    let headers = new HttpHeaders();
    headers = headers.set('Access-Key', '<secret>');
    headers = headers.set('Application-Name', 'exampleApp');

    return this.http.request<T>(verb, url, {
      body,
      headers
    }).pipe(
      catchError(error => {
        const statusText = error.statusText || 'Request failed';
        const status = error.status ?? 0;
        return throwError(() =>
          new Error(`Network Error: ${statusText} (${status})`)
        );
      })
    );
  }
}
