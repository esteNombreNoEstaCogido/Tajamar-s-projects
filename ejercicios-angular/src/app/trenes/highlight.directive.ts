import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  @Input() appHighlight: Date | null = null;
  @Input() highlightReferenceDate = new Date();

  constructor(
    private element: ElementRef<HTMLElement>,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  highlightUpcomingTrain(): void {
    if (!this.appHighlight) {
      return;
    }

    const hoursUntilDeparture =
      (this.appHighlight.getTime() - this.highlightReferenceDate.getTime()) / 3600000;

    if (hoursUntilDeparture >= 0 && hoursUntilDeparture <= 24) {
      this.renderer.setStyle(this.element.nativeElement, 'background-color', '#fff6cc');
    }
  }

  @HostListener('mouseleave')
  clearHighlight(): void {
    this.renderer.removeStyle(this.element.nativeElement, 'background-color');
  }
}
