import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailCard } from '../email-card/email-card';
import { Email } from '../Models/email';

@Component({
  selector: 'app-email-list',
  standalone: true,
  imports: [CommonModule, EmailCard],
  templateUrl: './email-list.html',
  styleUrls: ['./email-list.scss']
})
export class EmailList {
  private _emails = signal<Email[]>([]); // store as signal internally
  @Input() set emails(value: Email[]) {
    this._emails.set(value);
  }
  get emails() {
    return this._emails();
  }

  @Output() emailSelected = new EventEmitter<Email>();

  searchTerm = signal('');

  filteredEmails = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this._emails(); 
    return this._emails().filter(email =>
      email.sender.toLowerCase().includes(term)
    );
  });

  selectEmail(email: Email) {
    this.emailSelected.emit(email);
  }

  trackByEmail(index: number, email: Email) {
    return email.senderEmail;
  }
}
