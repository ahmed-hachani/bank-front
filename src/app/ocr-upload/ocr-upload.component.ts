import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OcrService } from '../services/ocr.service';
import { CreditRequest } from '../models/credit-request.entity';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-ocr-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ocr-upload.component.html',
  styleUrls: ['./ocr-upload.component.css']
})
export class OcrUploadComponent implements OnInit {
  templateFile: File | null = null;
  docFile: File | null = null;
  uploading = false;
  result: CreditRequest | null = null;
  error: string | null = null;
  userId: string | null = null;
  cinFile: File | null = null;

  ngOnInit(): void {
    // Check directly for token on init
    if (this.authService.getToken()) {
      this.userId = this.authService.getUserId();
      console.log('User ID:', this.userId);
    } else {
      // Optionally subscribe for future changes
      this.authService.isLoggedIn().subscribe(loggedIn => {
        if (loggedIn) {
          this.userId = this.authService.getUserId();
          console.log('User ID:', this.userId);
        } else {
          console.warn('User is not logged in');
        }
      });
    }
  }

  constructor(private ocrService: OcrService, private authService: AuthService) {}

  onTemplateFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.templateFile = input.files[0];
    }
  }

  onDocFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.docFile = input.files[0];
    }
  }
  onCinFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.cinFile = input.files[0];
  }
}

  onSubmit() {
  if (!this.docFile || !this.cinFile || !this.userId) return;

  this.uploading = true;
  this.result = null;
  this.error = null;

  this.ocrService.uploadDocxWithCin(this.docFile, this.cinFile, this.userId).subscribe({
    next: (res) => {
      this.result = res;
      this.uploading = false;
    },
    error: (err) => {
      console.error('Upload error:', err);
      this.error = "Erreur lors de l'envoi des fichiers.";
      this.uploading = false;
    }
  });
}
}
