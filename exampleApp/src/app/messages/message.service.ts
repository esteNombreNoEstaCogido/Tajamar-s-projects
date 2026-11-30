import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { Message } from './message.model';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private messagesSubject = new ReplaySubject<Message>(1);

  // ReplaySubject mantiene disponible el ultimo mensaje para nuevos suscriptores.
  messages: Observable<Message> = this.messagesSubject;

  reportMessage(message: Message): void {
    this.messagesSubject.next(message);
  }
}
