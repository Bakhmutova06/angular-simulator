import { Injectable } from '@angular/core';
import { Message } from '../message.interface';
import { MessageType } from '../../enums/message-type';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  public messages: Message[] = [];
  //Добавление сообщений, автоматическая генерация ID и размещение новых сообщений сверху
  private nextId: number = 1; //nextId-счётчик уникальных идентификаторов

  private addMessage(text: string, type: MessageType): void {//void — метод ничего не возвращает
  
    const message: Message = {
    id: this.nextId++,//this.nextId++ — присваивает текущий ID и увеличивает счётчик.
    text: text,
    type: type
  };

  this.messages.unshift(message);//unshift() — добавляет новый элемент в начало массива. Поэтому новое уведомление будет сверху.
  setTimeout(() => {//Таймер на 5 секунд
    this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
  this.messages = this.messages.filter(message => message.id !== id);
  }

  //методы уведомлений
  public showWarn(text: string): void {
  this.addMessage(text, MessageType.Warn);
  }

  public showError(text: string): void {
  this.addMessage(text, MessageType.Error);
  }

  public showSuccess(text: string): void {
  this.addMessage(text, MessageType.Success);
  }

  public showInfo(text: string): void {
  this.addMessage(text, MessageType.Info);
  }

}