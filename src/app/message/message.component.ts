import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Message } from '../message.interface';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  @Input({ required: true }) message!: Message;
  
  @Output() close = new EventEmitter<number>();

  public closeMessage(): void {
    this.close.emit(this.message.id);
  }
  //@Input() — позволяет передать данные из родительского компонента в дочерний.
}//message!: Message — свойство будет заполнено данными от родителя. Знак ! сообщает TypeScript, что значение поступит позже.