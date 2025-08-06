import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { ScoringParameterService } from '../../services/scoring-parameter.service';
 import { MatFormFieldModule } from '@angular/material/form-field';
 import { MatInputModule } from '@angular/material/input';
 import { MatSelectModule } from '@angular/material/select';
 import { MatTableModule } from '@angular/material/table';
 import { MatIconModule } from '@angular/material/icon';
 import { MatButtonModule } from '@angular/material/button';
 import { FormsModule } from '@angular/forms';
 import { MatCardModule } from '@angular/material/card';
 import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-scoring-parameter-admin',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatTableModule, MatIconModule, MatButtonModule, FormsModule, MatCardModule, CommonModule],
  templateUrl: './scoring-parameter-admin.component.html',
  styleUrls: ['./scoring-parameter-admin.component.css']
})
export class ScoringParameterAdminComponent implements OnInit {
   scoringParameters: any[] = [];
  formModel: any = {
    criterion: '',
    ruleCondition: '',
    value: '',
    score: null
  };
  isEditing = false;
  editingId: number | null = null;

  thresholds: any = {
    accepted: 60,
    manualReview: 50,
  };

  displayedColumns: string[] = ['criterion', 'ruleCondition', 'value', 'score', 'actions'];

  constructor(private scoringService: ScoringParameterService) {}

  ngOnInit(): void {
    this.loadParameters();
  }

  loadParameters(): void {
    this.scoringService.getAll().subscribe({
      next: (data) => this.scoringParameters = data,
      error: () => Swal.fire('Erreur', 'Échec du chargement des paramètres', 'error')
    });
  }

  saveParameter(): void {
    const operation = this.isEditing
      ? this.scoringService.update(this.editingId!, this.formModel)
      : this.scoringService.create(this.formModel);

    operation.subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: this.isEditing ? 'Paramètre modifié' : 'Paramètre ajouté',
          timer: 2000,
          showConfirmButton: false
        });
        this.resetForm();
        this.loadParameters();
      },
      error: () => Swal.fire('Erreur', 'Impossible de sauvegarder le paramètre', 'error')
    });
  }
  saveThresholds(): void {
  this.scoringService.saveThresholds(this.thresholds).subscribe({
    next: () => {
      Swal.fire('Succès', 'Les seuils ont été enregistrés avec succès.', 'success');
    },
    error: () => {
      Swal.fire('Erreur', 'Une erreur s\'est produite lors de l\'enregistrement.', 'error');
    }
  });
}

  edit(parameter: any): void {
    this.formModel = { ...parameter };
    this.editingId = parameter.id;
    this.isEditing = true;
  }

  delete(id: number): void {
    Swal.fire({
      title: 'Confirmer la suppression',
      text: 'Ce paramètre sera définitivement supprimé.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.scoringService.delete(id).subscribe({
          next: () => {
            Swal.fire('Supprimé', 'Le paramètre a été supprimé.', 'success');
            this.loadParameters();
          },
          error: () => Swal.fire('Erreur', 'Impossible de supprimer le paramètre', 'error')
        });
      }
    });
  }

  resetForm(): void {
    this.formModel = {
      criterion: '',
      condition: '',
      value: '',
      score: null
    };
    this.isEditing = false;
    this.editingId = null;
  }

}
