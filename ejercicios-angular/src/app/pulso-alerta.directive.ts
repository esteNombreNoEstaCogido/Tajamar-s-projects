import { Directive, ElementRef, HostBinding, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPulsoAlerta]',
})
export class PulsoAlertaDirective implements OnChanges {
  @Input() appPulsoAlerta = false;

  @HostBinding('style.cursor') cursor = 'default';
  @HostBinding('style.boxShadow') boxShadow = 'none';

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    if (this.appPulsoAlerta) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #dc3545');
      this.cursor = 'pointer';
      this.boxShadow = '0 0 14px rgba(220, 53, 69, 0.55)';
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'border', '1px solid rgba(0, 0, 0, 0.125)');
      this.cursor = 'default';
      this.boxShadow = 'none';
    }
  }
}