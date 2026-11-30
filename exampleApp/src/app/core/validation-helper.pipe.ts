import { Pipe, PipeTransform } from '@angular/core';
import { FormControl, ValidationErrors } from '@angular/forms';

@Pipe({
  name: 'validationFormat',
  standalone: true
})
export class ValidationHelperPipe implements PipeTransform {
  transform(source: unknown, name: string): string[] {
    const errors = source instanceof FormControl
      ? source.errors
      : source as ValidationErrors | null;
    return this.formatMessages(errors, name);
  }

  formatMessages(errors: ValidationErrors | null, name: string): string[] {
    const messages: string[] = [];

    for (const errorName in errors) {
      switch (errorName) {
        case 'required':
          messages.push(`You must enter a ${name}`);
          break;
        case 'minlength':
          messages.push(`A ${name} must be at least ${errors['minlength'].requiredLength} characters`);
          break;
        case 'pattern':
          messages.push(`The ${name} contains illegal characters`);
          break;
        case 'limit':
          messages.push(`The ${name} must be less than ${errors['limit'].limit}`);
          break;
        case 'hilow':
          messages.push(`The ${name} must be between ${errors['hilow'].low} and ${errors['hilow'].high}`);
          break;
        case 'unique':
        case 'unique-child':
          messages.push(`The ${name} must be unique`);
          break;
        case 'prohibited':
          messages.push(`The ${name} may not contain "${errors['prohibited'].prohibited}"`);
          break;
      }
    }
    return messages;
  }
}
