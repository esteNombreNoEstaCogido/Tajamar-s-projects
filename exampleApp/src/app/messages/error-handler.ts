import { ErrorHandler, Injectable, NgZone } from '@angular/core';
import { Message } from './message.model';
import { MessageService } from './message.service';

@Injectable({
  providedIn: 'root'
})
export class MessageErrorHandler implements ErrorHandler {
  constructor(
    private messageService: MessageService,
    private ngZone: NgZone
  ) {}

  handleError(error: unknown): void {
    const message = error instanceof Error
      ? error.message
      : String(error);

    // ngZone.run vuelve a entrar en la deteccion de cambios de Angular.
    this.ngZone.run(() => {
      this.messageService.reportMessage(
        new Message(message, true)
      );
    });
  }
}
