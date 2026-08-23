import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Message } from '../data/m001.data';

@Injectable()
export class M001Service {

  private readonly baseUrl = '/api/m001/messages';

  constructor(private readonly http: HttpClient) { }

  getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(this.baseUrl);
  }

  addMessage(message: Message): Observable<Message> {
    return this.http.post<Message>(this.baseUrl, message);
  }
}
