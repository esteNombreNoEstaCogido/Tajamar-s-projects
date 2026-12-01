import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Espejo } from './espejo';

describe('Espejo', () => {
  let component: Espejo;
  let fixture: ComponentFixture<Espejo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Espejo],
    }).compileComponents();

    fixture = TestBed.createComponent(Espejo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
