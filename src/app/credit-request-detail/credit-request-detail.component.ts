import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OcrService } from '../services/ocr.service';
import { CreditRequest } from '../models/credit-request.entity';
import { Location } from '@angular/common'; // Import Location here
import { CommonModule } from '@angular/common';
// Removed BrowserModule and BrowserAnimationsModule as they are typically imported once at the root module (AppModule)
// import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip'; // Added MatTooltipModule

@Component({
  selector: 'app-credit-request-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDividerModule,
    MatTooltipModule // Added MatTooltipModule here
  ],
  templateUrl: './credit-request-detail.component.html',
  styleUrls: ['./credit-request-detail.component.css']
})
export class CreditRequestDetailComponent implements OnInit {
  creditRequest: CreditRequest | null = null;

  constructor(
    private route: ActivatedRoute,
    private ocrService: OcrService,
    private location: Location,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.ocrService.getCreditRequestById(id).subscribe({
        next: (data) => this.creditRequest = data,
        error: (err) => { // Added error handling for clarity
          console.error('Failed to load credit request details', err);
          this.creditRequest = null;
          // Optionally, add a user-friendly message here (e.g., MatSnackBar)
        }
      });
    }
  }

  getScoreClass(score: number | undefined): string {
    if (score === undefined || score === null) {
      return ''; // Consistent with the previous component
    }
    if (score >= 60) {
      return 'high';
    } else if (score >= 50) {
      return 'medium';
    } else {
      return 'low';
    }
  }

  goBack(): void {
    this.location.back();
  }
}