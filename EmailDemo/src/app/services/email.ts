import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Email } from '../Models/email';



@Injectable({ providedIn: 'root' })
export class EmailService {
  private http = inject(HttpClient);
  private jsonUrl = 'assets/data/emails.json';

  getEmails(): Observable<Email[]> {
    return this.http.get<Email[]>(this.jsonUrl);
  }
}
