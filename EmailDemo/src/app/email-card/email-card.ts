import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Email } from '../Models/email';

@Component({
  selector: 'app-email-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-card.html',
  styleUrls: ['./email-card.scss']
})
export class EmailCard {
  @Input() email!: Email;
}
