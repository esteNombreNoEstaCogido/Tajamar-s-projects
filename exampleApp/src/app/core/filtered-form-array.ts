import { AbstractControl, FormArray } from '@angular/forms';

export type ValueFilter = (value: unknown) => boolean;

export class FilteredFormArray extends FormArray {
  // Los valores vacios no se incluyen al leer el valor del array.
  filter: ValueFilter | undefined = value => value === '' || value == null;

  getFilteredValue(): unknown[] {
    return this.controls
      .filter(control =>
        (control.enabled || this.disabled) &&
        !this.filter?.(control.value)
      )
      .map(control => control.value);
  }

  override push(control: AbstractControl,
    options?: { emitEvent?: boolean }): void {
    super.push(control, options);
    this.controls.forEach(child => child.updateValueAndValidity());
  }

  override removeAt(index: number,
    options?: { emitEvent?: boolean }): void {
    super.removeAt(index, options);
    this.controls.forEach(child => child.updateValueAndValidity());
  }
}
