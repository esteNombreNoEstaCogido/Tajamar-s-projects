import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PanelSonda } from './panel-sonda';

describe('PanelSonda', () => {
  let component: PanelSonda;
  let fixture: ComponentFixture<PanelSonda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelSonda],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelSonda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
