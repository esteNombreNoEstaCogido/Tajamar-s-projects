import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: Date, referenceDate: Date = new Date()): string {
    return departure.getTime() >= referenceDate.getTime() ? 'On Time' : 'Departed';
  }
}
