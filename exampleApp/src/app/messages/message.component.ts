import { Component, DestroyRef, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Message } from './message.model';
import { MessageService } from './message.service';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css'
})
export class MessageComponent {
  readonly lastMessage = signal<Message | undefined>(undefined);

  constructor(messageService: MessageService, destroyRef: DestroyRef) {
    messageService.messages
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe(message => this.lastMessage.set(message));
  }
}
