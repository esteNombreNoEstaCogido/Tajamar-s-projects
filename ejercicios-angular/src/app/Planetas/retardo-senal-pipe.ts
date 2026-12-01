import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'retardoSenal',
})
export class RetardoSenalPipe implements PipeTransform {
  transform(distanciaKm: number): string {
    if (distanciaKm == null || distanciaKm < 0) {
      return '0 seg';
    }

    const segundos = distanciaKm / 300000;

    if (segundos < 60) {
      return `${Math.round(segundos)} seg`;
    }

    const minutos = segundos / 60;
    return `${Number(minutos.toFixed(1))} min`;
  }
}