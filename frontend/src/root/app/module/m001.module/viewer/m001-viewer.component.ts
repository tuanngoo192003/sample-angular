import { Component, OnInit } from '@angular/core';

import { Message } from '../data/m001.data';
import { M001Service } from '../service/m001.service';

@Component({
  selector: 'app-m001-viewer',
  standalone: false,
  templateUrl: './m001-viewer.component.html',
  styleUrls: ['./m001-viewer.component.css']
})
export class M001ViewerComponent implements OnInit {

  messages: Message[] = [];
  loading = false;
  submitting = false;
  errorMessage = '';

  form: Message = this.emptyForm();

  constructor(private readonly m001Service: M001Service) { }

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.loading = true;
    this.errorMessage = '';
    this.m001Service.getMessages().subscribe({
      next: messages => {
        this.messages = messages;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Khong the tai danh sach message. Hay kiem tra backend da chay chua.';
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (!this.form.name.trim() || !this.form.content.trim()) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.m001Service.addMessage(this.form).subscribe({
      next: () => {
        this.form = this.emptyForm();
        this.submitting = false;
        this.loadMessages();
      },
      error: () => {
        this.errorMessage = 'Gui message that bai. Hay kiem tra backend da chay chua.';
        this.submitting = false;
      }
    });
  }

  private emptyForm(): Message {
    return { name: '', content: '', important: false };
  }
}
