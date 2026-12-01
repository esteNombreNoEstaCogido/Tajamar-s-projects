import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Euros } from './euros';

describe('Euros', () => {
  let component: Euros;
  let fixture: ComponentFixture<Euros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Euros],
    }).compileComponents();

    fixture = TestBed.createComponent(Euros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
