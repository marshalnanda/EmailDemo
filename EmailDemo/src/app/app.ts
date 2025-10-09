import { Component, signal, inject } from '@angular/core';
import { EmailService } from './services/email';
import { Email } from './Models/email';
import { EmailList } from './email-list/email-list';
import { EmailView } from './email-view/email-view';
import { SideNav } from './side-nav/side-nav';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SideNav, EmailList, EmailView, CommonModule ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  emails = signal<Email[]>([]);
  selectedEmail = signal<Email | null>(null);

  private emailService = inject(EmailService);

  constructor() {
    this.emailService.getEmails().subscribe(data => {
      this.emails.set(data);
      this.selectedEmail.set(data[0]);
    });
  }

  selectEmail(email: Email) {
    this.selectedEmail.set(email);
  }
  activeIndex: number = 0;

  onActiveIndexChange(index: number) {
    this.activeIndex = index;
  }
}
