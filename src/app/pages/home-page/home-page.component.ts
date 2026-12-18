import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../services/message.service';
import { MessageType } from '../../../enums/message-type';


@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  public location = '';
  public tourDate = '';
  public participants = '';
  public liveInputValue = '';
  
  public programFeatures = [
  {
    title: 'Опытный гид',
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    icon: '/images/Group_16.png'
  },
  {
    title: 'Безопасный поход',
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    icon: '/images/Group_17.png'
  },
  {
    title: 'Лояльные цены',
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    icon: '/images/Group_18.png'
  }
];

  public MessageType = MessageType;

  constructor(private messageService: MessageService) {}

  public showNotification(text: string, type: MessageType): void {
  switch (type) {
    case MessageType.Warn:
      this.messageService.showWarn(text);
      break;

    case MessageType.Error:
      this.messageService.showError(text);
      break;

    case MessageType.Success:
      this.messageService.showSuccess(text);
      break;

    case MessageType.Info:
      this.messageService.showInfo(text);
      break;
  }
}

}
