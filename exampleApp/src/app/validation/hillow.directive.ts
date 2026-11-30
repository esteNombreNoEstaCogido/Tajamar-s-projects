import {
  Directive,
  Input,
  SimpleChanges
} from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
  ValidatorFn
} from '@angular/forms';

export class HiLowValidator {
  static hiLow(high: number, low: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = parseFloat(control.value);
      if (isNaN(value) || value > high || value < low) {
        return { hilow: { high, low, actualValue: value } };
      }
      return null;
    };
  }
}

@Directive({
  selector: 'input[high][low]',
  standalone: true,
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: HiLowValidatorDirective,
    multi: true
  }]
})
export class HiLowValidatorDirective implements Validator {
  @Input() high: number | string | undefined;
  @Input() low: number | string | undefined;
  private validator?: ValidatorFn;

  ngOnChanges(changes: SimpleChanges): void {
    if ('high' in changes || 'low' in changes) {
      const high = typeof this.high === 'string'
        ? parseInt(this.high, 10) : this.high;
      const low = typeof this.low === 'string'
        ? parseInt(this.low, 10) : this.low;
      this.validator = HiLowValidator.hiLow(
        high ?? Number.MAX_VALUE,
        low ?? 0
      );
    }
  }

  validate(control: AbstractControl): ValidationErrors | null {
    return this.validator?.(control) ?? null;
  }
}
