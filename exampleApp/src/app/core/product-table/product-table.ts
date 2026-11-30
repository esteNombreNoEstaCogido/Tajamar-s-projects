import { CommonModule } from '@angular/common';
import { Component, ErrorHandler, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Message } from '../../messages/message.model';
import { MessageService } from '../../messages/message.service';
import { Product, ProductId } from '../../model/product.model';
import { Model } from '../../model/repository.model';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css'
})
export class ProductTableComponent implements OnInit {
  // [PAGINACION] Configuracion y pagina solicitada en la URL.
  pageSize = 5;
  requestedPage = 1;

  constructor(
    private model: Model,
    private errorHandler: ErrorHandler,
    private messageService: MessageService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.messageService.reportMessage(new Message('Products Table'));

    // [PAGINACION - QUERY PARAMETER] Lee ?page=N y valida la pagina.
    this.route.queryParamMap.subscribe(params => {
      const page = Number(params.get('page'));
      this.requestedPage =
        Number.isSafeInteger(page) && page >= 1 ? page : 1;
    });
  }

  getProducts(): Product[] {
    return this.model.getProducts();
  }

  get totalPages(): number {
    // [PAGINACION - TOTAL] Calcula el numero total de paginas.
    return Math.max(1, Math.ceil(this.getProducts().length / this.pageSize));
  }

  get currentPage(): number {
    // [PAGINACION - PAGINA ACTUAL] Evita paginas fuera del rango disponible.
    return Math.min(this.requestedPage, this.totalPages);
  }

  getPagedProducts(): Product[] {
    // [PAGINACION - CORTE] Obtiene solo los productos de la pagina actual.
    const start = (this.currentPage - 1) * this.pageSize;
    return this.getProducts().slice(start, start + this.pageSize);
  }

  deleteProduct(key: ProductId): void {
    this.model.deleteProduct(key).subscribe({
      next: () => {
        // [PAGINACION - ELIMINACION] Ajusta ?page si desaparece la ultima pagina.
        if (this.requestedPage !== this.currentPage) {
          void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { page: this.currentPage },
            queryParamsHandling: 'merge',
            replaceUrl: true
          });
        }
      },
      error: error => {
        console.error('Error deleting product', error);
        this.errorHandler.handleError(error);
      }
    });
  }

  confirmDelete(product: Product): void {
    if (product.id === undefined) {
      this.messageService.reportMessage(
        new Message('Unable to delete a product without an ID', true)
      );
      return;
    }

    if (window.confirm(`¿Quieres borrar ${product.name}?`)) {
      this.deleteProduct(product.id);
    }
  }
}
