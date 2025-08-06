import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, Location } from '@angular/common'; // Import Location here
import { CreditRequest } from '../models/credit-request.entity';
import { OcrService } from '../services/ocr.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import Swal from 'sweetalert2';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterModule } from '@angular/router'; // Ensure RouterModule is imported

@Component({
  selector: 'app-credit-request-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatListModule,
    MatDividerModule,
  ],
  templateUrl: './credit-request-detail-review.component.html',
  styleUrls: ['./credit-request-detail-review.component.css']
})
export class CreditRequestDetailReviewComponent implements OnInit {
  creditRequest?: CreditRequest;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private creditRequestService: OcrService,
    private location: Location,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.creditRequestService.getCreditRequestById(this.id.toString()).subscribe({
        next: (data) => this.creditRequest = data,
        error: (err) => console.error('Failed to load request details', err)
      });
    }
  }

  review(accept: boolean): void {
    const action = accept ? 'Accepter' : 'Refuser';
    Swal.fire({
      title: `Confirmer la révision?`,
      text: `Voulez-vous vraiment ${action.toLowerCase()} cette demande?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, ' + action,
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.creditRequestService.reviewManualRequest(this.id, accept).subscribe({
          next: (updated) => {
            this.creditRequest = updated;
            Swal.fire({
              icon: 'success',
              title: `Demande ${accept ? 'acceptée' : 'refusée'}!`,
              text: `La demande a été révisée avec succès.`,
              confirmButtonText: 'OK'
            });
          },
          error: (err) => {
            console.error('Failed to review request', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: `Impossible de ${action.toLowerCase()} la demande. Veuillez réessayer.`
            });
          }
        });
      }
    });
  }

  finalize(approve: boolean): void {
    const actionText = approve ? 'valider' : 'rejeter';
    const newStatus = approve ? 'VALIDATED' : 'REJECTED';

    Swal.fire({
      title: `Êtes-vous sûr de vouloir ${actionText} cette décision ?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, ' + actionText,
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.creditRequestService.validateFinalDecision(this.id, approve).subscribe({
          next: (updated) => {
            this.creditRequest = updated;
            Swal.fire({
              icon: 'success',
              title: `Décision ${newStatus.toLowerCase()} !`,
              text: `Un email a été envoyé à ${updated.email} pour notifier la décision.`,
              confirmButtonText: 'OK'
            });
          },
          error: (err) => {
            console.error('Erreur lors de la validation de la décision', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Impossible de traiter la demande. Veuillez réessayer.'
            });
          }
        });
      }
    });
  }

  getFormattedCinImageUrl(): SafeResourceUrl | null {
    if (!this.creditRequest?.cinImageUrl) return null;
    const safeUrl = 'http://localhost:8886/bank/' + this.creditRequest.cinImageUrl.replace(/\\/g, '/');
    return this.sanitizer.bypassSecurityTrustResourceUrl(safeUrl);
  }

  getScoreClass(score: number | undefined): string {
    if (score === undefined || score === null) return '';
    if (score >= 60) return 'high'; // For scores 60 and above
    else if (score >= 50) return 'medium'; // For scores between 50 and 59
    return 'low'; // For scores below 50
  }

  goBack(): void {
    this.location.back();
  }
}