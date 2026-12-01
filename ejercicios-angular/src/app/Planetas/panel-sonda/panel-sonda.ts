import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, NgClass, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Sonda } from '../../models/sonda.model';
import { PulsoAlertaDirective } from '../../pulso-alerta.directive';
import { RetardoSenalPipe } from '../retardo-senal-pipe';

@Component({
  selector: 'app-panel-sonda',
  imports: [
    NgClass,
    NgStyle,
    UpperCasePipe,
    TitleCasePipe,
    DatePipe,
    PulsoAlertaDirective,
    RetardoSenalPipe,
  ],
  templateUrl: './panel-sonda.html',
  styleUrl: './panel-sonda.css',
})
export class PanelSondaComponent {
  @Input({ required: true }) sonda!: Sonda;
  @Output() recargarSonda = new EventEmitter<string>();

  get bateriaCritica(): boolean {
    return this.sonda.bateria < 20;
  }

  get enAlerta(): boolean {
    return !this.sonda.enLinea || this.bateriaCritica;
  }

  enviarPulsoRecarga(): void {
    this.recargarSonda.emit(this.sonda.id);
  }
}