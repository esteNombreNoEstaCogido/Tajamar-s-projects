import { DestroyRef, Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { ValidationHelperPipe } from './validation-helper.pipe';

@Directive({
  selector: '[validationErrors]',
  standalone: true
})
export class ValidationErrorsDirective {
  @Input() validationErrors?: FormGroup;
  @Input() control = '';
  @Input() label?: string;

  constructor(
    private container: ViewContainerRef,
    private template: TemplateRef<{ $implicit: string }>,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    const formatter = new ValidationHelperPipe();
    if (!this.validationErrors || !this.control) {
      return;
    }

    const control = this.validationErrors.get(this.control);
    if (!control) {
      return;
    }

    // Crear o borrar los mensajes cada vez que cambie el estado del control.
    const renderErrors = () => {
      this.container.clear();

      if (control.dirty && control.invalid && control.errors) {
        const messages = formatter.formatMessages(
          control.errors,
          this.label ?? this.control
        );
        messages.forEach(message => {
          this.container.createEmbeddedView(this.template, {
            $implicit: message
          });
        });
      }
    };

    control.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(renderErrors);
    renderErrors();
  }
}
