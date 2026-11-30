import { Component, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EMPTY, Observable, switchMap, tap } from 'rxjs';
import { Message } from '../../messages/message.model';
import { MessageService } from '../../messages/message.service';
import { Details, Product } from '../../model/product.model';
import { Model } from '../../model/repository.model';
import { ValidationErrorsDirective } from '../validation-errors.directive';
import { FilteredFormArray } from '../filtered-form-array';
import { LimitValidator } from '../../validation/limit';
import { HiLowValidatorDirective } from '../../validation/hillow.directive';
import { UniqueValidator } from '../../validation/unique';
import { ProhibitedValidator } from '../../validation/prohibited';
import { ProductId } from '../../model/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ValidationErrorsDirective,
    HiLowValidatorDirective,
    RouterLink,
    AsyncPipe
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent implements OnInit {
  product = new Product();
  editing = false;
  // [NAVEGACION PREVIOUS/NEXT] Observables con el producto anterior y siguiente.
  previousProductId$?: Observable<ProductId>;
  nextProductId$?: Observable<ProductId>;

  // FormArray: permite crear un numero variable de controles Keywords.
  // [FORMULARIO REACTIVO - KEYWORDS] FormArray para keywords dinamicas.
  keywordGroup = new FilteredFormArray([
    this.createKeywordFormControl()
  ], {
    validators: UniqueValidator.unique()
  });

  // FormControl define el valor y las reglas de cada campo.
  // FormGroup agrupa controles y permite procesarlos como un solo formulario.
  productForm = new FormGroup({
    name: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[A-Za-z ]+$')
      ],
      updateOn: 'change'
    }),
    category: new FormControl('', {
      validators: Validators.required,
      // Validador asincrono: no permite ski ni swim.
      asyncValidators: ProhibitedValidator.prohibited()
    }),
    price: new FormControl('', {
      validators: [
        Validators.required,
        Validators.pattern('^[0-9.]+$'),
        LimitValidator.limit(300)
      ]
    }),
    details: new FormGroup({
      supplier: new FormControl('', {
        validators: Validators.required
      }),
      keywords: this.keywordGroup
    })
  });

  constructor(
    private model: Model,
    private route: ActivatedRoute,
    private router: Router,
    private messageService: MessageService,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    // [ROUTING - PARAMETROS] Lee mode e id de la URL.
    // Los parámetros permiten abrir directamente /form/edit/2 o /form/create.
    this.route.paramMap
      .pipe(
        switchMap(params => {
          const mode = params.get('mode');
          const id = params.get('id');

          if (mode === 'create') {
            this.setCreateMode();
            return EMPTY;
          }

          if (mode !== 'edit' || id === null) {
            this.messageService.reportMessage(
              new Message('Invalid form route', true)
            );
            void this.router.navigate(['/']);
            return EMPTY;
          }

          // La carga inicial es asíncrona; buscamos el producto cuando termine.
          return this.model.getProductWhenReady(id).pipe(
            tap(product => {
              if (product) {
                this.setProduct(product);
              } else {
                this.messageService.reportMessage(
                  new Message('Unable to find product to edit', true)
                );
                void this.router.navigate(['/']);
              }
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        error: error => {
          console.error('Error loading product for editing', error);
          this.messageService.reportMessage(
            new Message('Unable to load product for editing', true)
          );
        }
      });
  }

  private setProduct(product: Product): void {
    // [MODO EDICION] Convierte la respuesta en el objeto editado y calcula la navegacion.
    this.editing = true;
    // Clonamos para que una respuesta REST fallida no altere la tabla local.
    this.product = new Product(
      product.id,
      product.name,
      product.category,
      product.price,
      product.details
        ? new Details(
            product.details.supplier,
            [...(product.details.keywords ?? [])]
          )
        : undefined
    );
    this.messageService.reportMessage(
      new Message(`EDIT: ${this.product.name}`)
    );
    this.previousProductId$ =
      this.model.getPreviousProductId(this.product.id);
    this.nextProductId$ =
      this.model.getNextProductId(this.product.id);
    this.populateForm();
  }

  private setCreateMode(): void {
    // [MODO CREACION] Prepara un producto vacio y el formulario reactivo.
    this.editing = false;
    this.product = new Product(undefined, '', '', undefined, new Details('', []));
    this.messageService.reportMessage(new Message('Creating New Product'));
    this.populateForm();
  }

  private populateForm(): void {
    const keywords = this.product.details?.keywords ?? [];
    this.keywordGroup.clear({ emitEvent: false });

    // Se crea un control por cada keyword existente.
    // Si no existen, se conserva un unico campo vacio para facilitar la entrada.
    for (const keyword of keywords.length > 0 ? keywords : ['']) {
      this.keywordGroup.push(
        this.createKeywordFormControl(keyword),
        { emitEvent: false }
      );
    }

    // reset() deja el FormGroup pristine y untouched.
    // El objeto recibido rellena todos los controles por nombres.
    this.productForm.reset(
      {
        name: this.product.name ?? '',
        category: this.product.category ?? '',
        price: this.product.price?.toString() ?? '',
        details: {
          supplier: this.product.details?.supplier ?? '',
          keywords: keywords.length > 0 ? keywords : ['']
        }
      },
      { emitEvent: false }
    );
  }

  submitForm(): void {
    if (!this.productForm.valid) {
      this.messageService.reportMessage(
        new Message('The form contains invalid values.', true)
      );
      return;
    }

    const formValue = this.productForm.getRawValue();
    this.product.name = String(formValue.name ?? '').trim();
    this.product.category = String(formValue.category ?? '').trim();
    this.product.price = Number(formValue.price);
    this.product.details = new Details(
      String(formValue.details?.supplier ?? '').trim(),
      this.keywordGroup.getFilteredValue()
        .map(keyword => String(keyword ?? '').trim())
        .filter(keyword => keyword.length > 0)
    );

    // Esperamos la respuesta REST antes de limpiar el formulario.
    // Si falla, se conservan los datos introducidos por el usuario.
    this.model.saveProduct(this.product).subscribe({
      next: () => {
        this.messageService.reportMessage(
          new Message(this.editing ? 'Product updated' : 'Product created')
        );
        void this.router.navigate(['/']);
      },
      error: error => {
        console.error('Error saving product', error);
        this.messageService.reportMessage(
          new Message('Unable to save product', true)
        );
      }
    });
  }

  addKeyword(): void {
    this.keywordGroup.push(this.createKeywordFormControl());
  }

  removeKeyword(index: number): void {
    if (this.keywordGroup.length > 1) {
      this.keywordGroup.removeAt(index);
    }
  }

  private createKeywordFormControl(
    value = ''
  ): FormControl<string> {
    return new FormControl(value, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern('^[A-Za-z ]+$')
      ]
    });
  }
}
