import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

function fechaFuturaValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const elegida = new Date(`${control.value}T00:00:00`);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    return elegida > hoy ? null : { fechaNoFutura: true };
  };
}

function edadPositivaOpcionalValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '' || control.value === undefined) {
      return null;
    }
    const num = Number(control.value);
    return !Number.isNaN(num) && num > 0 ? null : { edadInvalida: true };
  };
}

function minimoUnInvitadoValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control instanceof FormArray) {
      return control.length >= 1 ? null : { sinInvitados: true };
    }
    return null;
  };
}

@Component({
  selector: 'app-registro-evento',
  imports: [ReactiveFormsModule],
  templateUrl: './registro-evento.html',
  styleUrl: './registro-evento.css',
})
export class RegistroEvento {
  private fb = inject(FormBuilder);

  eventoForm = this.fb.group({
    evento: this.fb.group({
      nombreEvento: ['', [Validators.required, Validators.minLength(5)]],
      fechaEvento: ['', [Validators.required, fechaFuturaValidator()]],
      ubicacion: ['', [Validators.required]],
    }),
    invitados: this.fb.array<FormGroup>([], [minimoUnInvitadoValidator()]),
  });

  get eventoGroup(): FormGroup {
    return this.eventoForm.get('evento') as FormGroup;
  }

  get invitadosArray(): FormArray<FormGroup> {
    return this.eventoForm.get('invitados') as FormArray<FormGroup>;
  }

  crearInvitadoGroup(): FormGroup {
    return this.fb.group({
      nombre: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      edad: [null as number | null, [edadPositivaOpcionalValidator()]],
    });
  }

  agregarInvitado(): void {
    this.invitadosArray.push(this.crearInvitadoGroup());
  }

  eliminarInvitado(index: number): void {
    this.invitadosArray.removeAt(index);
  }

  enviar(): void {
    if (this.eventoForm.valid) {
      console.log('Evento registrado:', this.eventoForm.getRawValue());
    }
  }
}