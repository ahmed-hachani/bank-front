import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from "../pages/home/header/header.component";
import { FooterComponent } from "../pages/home/footer/footer.component";
import { CreditRequest } from '../models/credit-request.entity';
import { OcrService } from '../services/ocr.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-simulation1',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './simulation1.component.html',
  styleUrls: ['./simulation1.component.css']
})
export class Simulation1Component {
  docFile: File | null = null;
uploading = false;
ocrResult: CreditRequest | null = null;
ocrError: string | null = null;
cinFile: File | null = null;
  simulationForm: FormGroup;
  currentStep: number = 1;
  showResult: boolean = false;
  monthlyPayment: number | null = null;
  totalCost: number | null = null;
  requestedAmount: number = 25000;
  selectedDuration: number = 10;
  selectedCreditType: string = 'auto';
  sliderFillPercentage: string = '25%';

  durations = [5, 10, 15, 20, 25];
  
  creditTypes = [
    { value: 'immobilier', name: 'Immobilier', description: 'Achat, construction ou rénovation', icon: 'fas fa-home' },
    { value: 'consommation', name: 'Consommation', description: 'Projets personnels ou achats', icon: 'fas fa-shopping-cart' },
    { value: 'travaux', name: 'Travaux', description: 'Rénovation ou amélioration habitat', icon: 'fas fa-tools' },
    { value: 'auto', name: 'Auto', description: 'Achat véhicule neuf ou occasion', icon: 'fas fa-car' }
  ];

  constructor(private fb: FormBuilder,
  private ocrService: OcrService,
  private authService: AuthService) {
    this.simulationForm = this.fb.group({
      requestedAmount: [25000, [Validators.required, Validators.min(1000), Validators.max(100000)]],
      duration: [10, Validators.required],
      interestRate: [3.5, [Validators.required, Validators.min(0.1), Validators.max(20)]],
      creditType: ['auto', Validators.required],
      salary: [null, [Validators.required, Validators.min(800)]],
      identityDoc: [null, Validators.required],
      incomeDoc: [null, Validators.required]
    });

    this.calculateMonthlyPayment();
  }
onDocFileChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.docFile = input.files[0];
  }
}

submitOcrDoc(): void {
  if (!this.docFile || !this.cinFile || !this.authService.getUserId()) return;

  this.uploading = true;
  this.ocrResult = null;
  this.ocrError = null;

  const userId = this.authService.getUserId()!;
  this.ocrService.uploadDocxWithCin(this.docFile, this.cinFile, userId).subscribe({
    next: (res) => {
      this.ocrResult = res;
      this.uploading = false;
      // Optional: patch values to your simulation form
      this.simulationForm.patchValue({
        salary: res.salary || this.simulationForm.get('salary')?.value
      });
    },
    error: (err) => {
      console.error(err);
      this.ocrError = "Erreur lors de l'analyse OCR du document.";
      this.uploading = false;
    }
  });
}
  onAmountChange(event: any): void {
    const value = parseInt(event.target.value);
    this.requestedAmount = value;
    this.simulationForm.get('requestedAmount')?.setValue(value);
    this.updateSliderFill();
    this.calculateMonthlyPayment();
  }

  updateSliderFill(): void {
    const percent = (this.requestedAmount / 100000) * 100;
    this.sliderFillPercentage = percent + '%';
  }

  nextStep(): void {
    if (this.currentStep === 1) {
      if (!this.simulationForm.get('requestedAmount')?.valid || 
          !this.simulationForm.get('duration')?.valid ||
          !this.simulationForm.get('interestRate')?.valid) {
        alert('Veuillez remplir tous les champs requis');
        return;
      }
    } else if (this.currentStep === 2) {
      if (!this.simulationForm.get('creditType')?.valid || 
          !this.simulationForm.get('salary')?.valid) {
        alert('Veuillez sélectionner un type de crédit et indiquer votre revenu');
        return;
      }
    }
    
    this.currentStep++;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  selectDuration(duration: number): void {
    this.selectedDuration = duration;
    this.simulationForm.get('duration')?.setValue(duration);
    this.calculateMonthlyPayment();
  }

  selectCreditType(type: string): void {
    this.selectedCreditType = type;
    this.simulationForm.get('creditType')?.setValue(type);
  }

  calculateMonthlyPayment(): void {
    const amount = this.simulationForm.get('requestedAmount')?.value;
    const duration = this.simulationForm.get('duration')?.value;
    const rate = this.simulationForm.get('interestRate')?.value;

    if (amount && duration && rate) {
      const monthlyRate = (rate / 100) / 12;
      const numberOfPayments = duration * 12;
      
      this.monthlyPayment = (amount * monthlyRate) / 
                          (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
      
      this.totalCost = (this.monthlyPayment * numberOfPayments) - amount;
    } else {
      this.monthlyPayment = null;
      this.totalCost = null;
    }
  }

  onFileChange(event: any, controlName: string): void {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.simulationForm.get(controlName)?.setValue(file);
    }
  }

  getCreditTypeName(): string {
    const type = this.creditTypes.find(t => t.value === this.selectedCreditType);
    return type ? type.name : '';
  }

  onSubmit(): void {
    if (this.simulationForm.valid) {
      console.log('Formulaire soumis:', this.simulationForm.value);
      this.showResult = true;
    } else {
      alert('Veuillez remplir tous les champs requis');
    }
  }

  resetForm(): void {
    this.simulationForm.reset({
      requestedAmount: 25000,
      duration: 10,
      interestRate: 3.5,
      creditType: 'auto'
    });
    this.requestedAmount = 25000;
    this.selectedDuration = 10;
    this.selectedCreditType = 'auto';
    this.currentStep = 1;
    this.showResult = false;
    this.updateSliderFill();
    this.calculateMonthlyPayment();
  }
}