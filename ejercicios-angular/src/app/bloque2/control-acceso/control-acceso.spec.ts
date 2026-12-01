import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlAcceso } from './control-acceso';

describe('ControlAcceso', () => {
  let component: ControlAcceso;
  let fixture: ComponentFixture<ControlAcceso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlAcceso],
    }).compileComponents();

    fixture = TestBed.createComponent(ControlAcceso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
