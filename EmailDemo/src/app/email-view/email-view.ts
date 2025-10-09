import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Email } from '../Models/email';

@Component({
  selector: 'app-email-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-view.html',
  styleUrls: ['./email-view.scss']
})
export class EmailView {
  @Input() email!: Email | null;
}
