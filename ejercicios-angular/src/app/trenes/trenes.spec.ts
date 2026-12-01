import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrainListComponent } from './train-list';
import { TrainNamePipe } from './train-name.pipe';
import { TrainStatusPipe } from './train-status.pipe';
import { Train } from './train.model';
import { Trenes } from './trenes';

describe('Trenes', () => {
  let component: Trenes;
  let fixture: ComponentFixture<Trenes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trenes],
    }).compileComponents();

    fixture = TestBed.createComponent(Trenes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create with the practice train data', () => {
    expect(component).toBeTruthy();
    expect(component.trains.length).toBe(5);
    expect(component.referenceDate.getFullYear()).toBe(2025);
    expect(component.referenceDate.getMonth()).toBe(0);
    expect(component.referenceDate.getDate()).toBe(14);
  });

  it('adds, edits, and deletes trains', () => {
    const newTrain: Train = {
      id: 0,
      name: 'morning train',
      departure: new Date('2025-01-17T09:00:00'),
      destination: 'Malaga',
    };

    component.saveTrain(newTrain);
    expect(component.trains.at(-1)).toEqual({ ...newTrain, id: 6 });

    component.editTrain(component.trains[0]);
    component.saveTrain({ ...component.selectedTrain!, name: 'updated train' });
    expect(component.trains[0].name).toBe('updated train');

    component.deleteTrain(6);
    expect(component.trains.some((train) => train.id === 6)).toBe(false);
  });

  it('formats names and calculates status against the practice reference time', () => {
    const namePipe = new TrainNamePipe();
    const statusPipe = new TrainStatusPipe();

    expect(namePipe.transform('intercity express')).toBe('Intercity Express');
    expect(statusPipe.transform(component.trains[0].departure, component.referenceDate)).toBe(
      'On Time',
    );
    expect(statusPipe.transform(component.trains[2].departure, component.referenceDate)).toBe(
      'Departed',
    );
  });

  it('searches and paginates the train list', () => {
    const list = new TrainListComponent();
    list.trains = component.trains;

    expect(list.paginatedTrains.length).toBe(3);
    expect(list.totalPages).toBe(1);

    list.updateSearch('shinkan');

    expect(list.currentPage).toBe(1);
    expect(list.paginatedTrains.map((train) => train.name)).toEqual(['shinkanSebas']);
  });
});
