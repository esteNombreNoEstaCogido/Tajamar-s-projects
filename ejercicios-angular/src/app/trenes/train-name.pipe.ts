import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trainName',
  standalone: true,
})
export class TrainNamePipe implements PipeTransform {
  transform(name: string): string {
    return name.replace(/\b\w/g, (letter) => letter.toUpperCase());
  }
}
