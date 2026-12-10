import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
  }
  //public Метод доступен извне
  //setItem Название метода — установить значение
  //<T> Универсальный тип
  //key: string	Ключ хранилища
  //value: T Значение любого типа
  //void Метод ничего не возвращает
  //JSON.stringify() Преобразует данные в строку JSON


  /*Получаем значение из LocalStorage*/
  public getItem<T>(key: string): T | null {
  const value = localStorage.getItem(key);

  if (value === null) {
    return null;
  }

  return JSON.parse(value) as T;
  }

  //getItem<T> — получаем значение указанного типа.
  //key: string — ключ, по которому ищем данные.
  //T | null — метод вернёт либо данные типа T, либо null, если ключ не найден.
  //JSON.parse() — превращает строку JSON обратно в данные.
  //as T — сообщает TypeScript, что результат нужно считать типом T.


  /*Удаляем определённый элемент*/
  public removeItem(key: string): void {
  localStorage.removeItem(key);
  }
  //removeItem — название метода.
  //key: string — ключ элемента, который нужно удалить.
  //localStorage.removeItem(key) — удаляет только элемент с указанным ключом.
  //void — ничего не возвращает.

  /*Очищаем всё хранилище*/
  public clear(): void {
  localStorage.clear();
  }
  //removeItem(key)	Удаляет один конкретный элемент
  //clear()	Удаляет все данные из LocalStorage текущего сайта

  
}
