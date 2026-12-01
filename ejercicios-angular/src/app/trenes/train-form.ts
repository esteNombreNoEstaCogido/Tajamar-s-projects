import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Train } from './train.model';

@Component({
  selector: 'app-train-form',
  imports: [FormsModule],
  templateUrl: './train-form.html',
  styleUrl: './train-form.css',
})
export class TrainFormComponent implements OnChanges {
  @Input() trainToEdit: Train | null = null;
  @Output() saveTrain = new EventEmitter<Train>();
  @Output() cancelEdit = new EventEmitter<void>();

  name = '';
  departure = '';
  destination = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trainToEdit']) {
      this.loadTrain();
    }
  }

  submitForm(): void {
    this.saveTrain.emit({
      id: this.trainToEdit?.id ?? 0,
      name: this.name.trim(),
      departure: new Date(this.departure),
      destination: this.destination.trim(),
    });

    this.name = '';
    this.departure = '';
    this.destination = '';
  }

  cancel(): void {
    this.cancelEdit.emit();
  }

  private loadTrain(): void {
    if (!this.trainToEdit) {
      this.name = '';
      this.departure = '';
      this.destination = '';
      return;
    }

    this.name = this.trainToEdit.name;
    this.departure = this.toLocalDateTime(this.trainToEdit.departure);
    this.destination = this.trainToEdit.destination;
  }

  private toLocalDateTime(date: Date): string {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return localDate.toISOString().slice(0, 16);
  }
}
