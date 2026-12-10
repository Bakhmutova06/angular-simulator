
import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {

  public companyName = 'РУМТИБЕТ';

  public menuItems = [
  { title: 'Главная', link: '/' },
  { title: 'Про гида', link: '/', fragment: 'about' },
  { title: 'Программа тура', link: '/', fragment: 'program' },
  { title: 'Стоимость', link: '/', fragment: 'price' },
  { title: 'Блог', link: '/', fragment: 'blog' },
  { title: 'Контакты', link: '/', fragment: 'contacts' },
  { title: 'Пользователи', link: '/users' }
];

  public currentDate: string = this.getCurrentDate();
  public showDate = false;

  public clickCount = 0;
  public showClicker = false;

  @Output() consultationClick = new EventEmitter<void>();

  private timerId: ReturnType<typeof setInterval> | undefined;

  public ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.currentDate = this.getCurrentDate();
    }, 1000);
  }

  public ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  public increaseClickCount(): void {
    this.clickCount++;
  }

  public decreaseClickCount(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  public onConsultationClick(): void {
    this.consultationClick.emit();
  }

  private getCurrentDate(): string {
    return new Date().toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }
}

