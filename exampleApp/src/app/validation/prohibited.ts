import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors
} from '@angular/forms';
import { Observable, Subject } from 'rxjs';

export class ProhibitedValidator {
  static prohibitedTerms = ['ski', 'swim'];

  static prohibited(): AsyncValidatorFn {
    return (control: AbstractControl):
      Promise<ValidationErrors | null> |
      Observable<ValidationErrors | null> => {
      const subject = new Subject<ValidationErrors | null>();

      // Simula una llamada remota sin bloquear el resto del formulario.
      setTimeout(() => {
        const value = String(control.value ?? '').toLowerCase();
        const prohibited = this.prohibitedTerms.find(term =>
          value.includes(term));
        subject.next(prohibited ? { prohibited: { prohibited } } : null);
        subject.complete();
      }, 1000);

      return subject;
    };
  }
}
