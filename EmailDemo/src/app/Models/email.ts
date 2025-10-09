import { Attachment } from './attachment';
export interface Email {
  avatarUrl: string;
  sender: string;
  senderEmail: string;
  date: string;
  subject: string;
  snippet: string;
  body: string;
  attachmentsCount?: number;
  attachments?: Attachment[];
}