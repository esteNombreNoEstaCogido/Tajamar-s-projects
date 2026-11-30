import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class LimitValidator {
  static limit(limit: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = parseFloat(control.value);
      if (isNaN(value) || value > limit) {
        return {
          limit: { limit, actualValue: value }
        };
      }
      return null;
    };
  }
}
