import {
  AbstractControl,
  FormArray,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export class UniqueValidator {
  static uniqueChild(control: AbstractControl): ValidationErrors | null {
    return control.parent?.hasError('unique')
      ? { 'unique-child': {} }
      : null;
  }

  static unique(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!(control instanceof FormArray)) {
        return null;
      }

      const badElements: AbstractControl[] = [];
      const goodElements: AbstractControl[] = [];

      control.controls.forEach((child, index) => {
        const duplicated = control.controls
          .filter((_, targetIndex) => targetIndex !== index)
          .some(target => target.value !== '' &&
            target.value === child.value);

        if (duplicated) {
          badElements.push(child);
        } else {
          goodElements.push(child);
        }
      });

      // Se actualiza en el siguiente ciclo para que el padre ya tenga el error.
      setTimeout(() => {
        badElements.forEach(child => {
          if (!child.hasValidator(this.uniqueChild)) {
            child.markAsDirty();
            child.addValidators(this.uniqueChild);
            child.updateValueAndValidity({
              onlySelf: true,
              emitEvent: false
            });
          }
        });
        goodElements.forEach(child => {
          if (child.hasValidator(this.uniqueChild)) {
            child.removeValidators(this.uniqueChild);
            child.updateValueAndValidity({
              onlySelf: true,
              emitEvent: false
            });
          }
        });
      }, 0);

      return badElements.length > 0 ? { unique: {} } : null;
    };
  }
}
