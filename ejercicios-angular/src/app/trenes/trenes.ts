import { Component } from '@angular/core';
import { HeaderComponent } from './header';
import { Train } from './train.model';
import { TrainFormComponent } from './train-form';
import { TrainListComponent } from './train-list';

@Component({
  selector: 'app-trenes',
  imports: [HeaderComponent, TrainFormComponent, TrainListComponent],
  styleUrl: './trenes.css',
  templateUrl: './trenes.html',
})
export class Trenes {
  readonly referenceDate = new Date(2025, 0, 14, 20, 0);
  selectedTrain: Train | null = null;

  trains: Train[] = [
    {
      id: 1,
      name: 'fast Sebas',
      departure: new Date('2025-01-15T08:30:00'),
      destination: 'Madrid',
    },
    {
      id: 2,
      name: 'shinkanSebas',
      departure: new Date('2025-01-15T10:45:00'),
      destination: 'Barcelona',
    },
    {
      id: 3,
      name: 'sebasAve',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Galicia',
    },
    {
      id: 4,
      name: 'LOndon Eye Sebas',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Bogota',
    },
    {
      id: 5,
      name: 'Sebas Express',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Madrid',
    },
    {
      id: 6,
      name: 'ya tu Sebas',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Tajamar',
    },
  ];

  saveTrain(train: Train): void {
    if (this.selectedTrain) {
      this.trains = this.trains.map((currentTrain) =>
        currentTrain.id === this.selectedTrain?.id
          ? { ...train, id: currentTrain.id }
          : currentTrain,
      );
    } else {
      const nextId = Math.max(0, ...this.trains.map((currentTrain) => currentTrain.id)) + 1;
      this.trains = [...this.trains, { ...train, id: nextId }];
    }

    this.selectedTrain = null;
  }

  editTrain(train: Train): void {
    this.selectedTrain = { ...train };
  }

  deleteTrain(id: number): void {
    this.trains = this.trains.filter((train) => train.id !== id);

    if (this.selectedTrain?.id === id) {
      this.selectedTrain = null;
    }
  }

  cancelEdit(): void {
    this.selectedTrain = null;
  }
}
