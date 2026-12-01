import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroEvento } from './registro-evento';

describe('RegistroEvento', () => {
  let component: RegistroEvento;
  let fixture: ComponentFixture<RegistroEvento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroEvento],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroEvento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
