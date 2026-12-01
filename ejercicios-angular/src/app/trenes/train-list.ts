import { DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from './highlight.directive';
import { TrainNamePipe } from './train-name.pipe';
import { TrainStatusPipe } from './train-status.pipe';
import { Train } from './train.model';

@Component({
  selector: 'app-train-list',
  imports: [
    DatePipe,
    FormsModule,
    HighlightDirective,
    NgClass,
    NgStyle,
    TrainNamePipe,
    TrainStatusPipe,
    UpperCasePipe,
  ],
  templateUrl: './train-list.html',
  styleUrl: './train-list.css',
})
export class TrainListComponent implements OnChanges {
  @Input() trains: Train[] = [];
  @Input() referenceDate = new Date();
  @Output() editTrain = new EventEmitter<Train>();
  @Output() deleteTrain = new EventEmitter<number>();

  searchName = '';
  currentPage = 1;
  readonly pageSize = 3;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trains']) {
      this.currentPage = Math.min(this.currentPage, this.totalPages);
    }
  }

  get filteredTrains(): Train[] {
    const search = this.searchName.trim().toLowerCase();
    return this.trains.filter((train) => train.name.toLowerCase().includes(search));
  }

  get paginatedTrains(): Train[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTrains.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredTrains.length / this.pageSize));
  }

  updateSearch(value: string): void {
    this.searchName = value;
    this.currentPage = 1;
  }

  changePage(page: number): void {
    this.currentPage = Math.min(this.totalPages, Math.max(1, page));
  }
}
