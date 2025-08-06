import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  signInForm: FormGroup;
  signUpForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  // Regex personnalisé pour le mot de passe
  private passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.signInForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.signUpForm = this.fb.group({
  firstname: ['', Validators.required],
  lastname: ['', Validators.required],
  placeOfBirth: ['', Validators.required],
  dateOfBirth: ['', Validators.required],
  nationality: ['', Validators.required],
  gender: ['', Validators.required],
  cin: ['', Validators.required],
  email: ['', [Validators.required, Validators.email, this.realEmailValidator]],
  username: ['', Validators.required],
  password: ['', [
    Validators.required,
    Validators.minLength(6),
    Validators.pattern(this.passwordRegex)
  ]],
  confirmPassword: ['', Validators.required]
}, {
  validators: this.passwordMatchValidator
});
  }

  // Validation personnalisée : Correspondance des mots de passe
  passwordMatchValidator(formGroup: FormGroup): void {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      formGroup.get('confirmPassword')?.setErrors({ mismatch: true });
    }
  }

  // Validation personnalisée : Format d'email réaliste
  realEmailValidator(control: any): { [key: string]: boolean } | null {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(control.value) ? null : { invalidEmail: true };
  }

  // Connexion
  onSignIn(): void {
  if (this.signInForm.invalid) return;

  this.isLoading = true;
  const credentials = this.signInForm.value;

  this.authService.login(credentials).subscribe({
    next: (res: any) => {
      localStorage.setItem('Token', res.jwt);
      localStorage.setItem('roles', JSON.stringify(res.roles));
      this.isLoading = false;

      Swal.fire({
        icon: 'success',
        title: 'Connexion réussie',
        showConfirmButton: false,
        timer: 1500
      });

      if (res.roles.includes('ADMIN')) {
        this.router.navigate(['/admin/interest-rate']);
      } else if (res.roles.includes('USER')) {
        this.router.navigate(['/client/credit-requests']);
      }
    },
    error: (error) => {
  this.isLoading = false;
  const backendError = error?.error?.error;
  const message = error?.error?.message;

  if (backendError === 'UserNotEnabledException') {
    Swal.fire({
      icon: 'info',
      title: 'Compte non activé',
      text: 'Votre compte est en attente d’activation par l’administrateur.',
      confirmButtonText: 'OK'
    });
  } else if (backendError === 'UserNotAuthenticatedException') {
    Swal.fire({
      icon: 'error',
      title: 'Échec de connexion',
      text: 'Identifiants incorrects. Veuillez réessayer.',
      confirmButtonText: 'Fermer'
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Erreur inconnue',
      text: message || 'Une erreur est survenue.',
      confirmButtonText: 'Fermer'
    });
  }
}
  });
}

  // Inscription
onSignUp(): void {
  if (this.signUpForm.invalid) return;

  this.isLoading = true;

  const userData = { ...this.signUpForm.value };
  delete userData.confirmPassword;

  this.authService.register(userData).subscribe({
    next: () => {
      this.signUpForm.reset();
      this.isLoading = false;
      document.getElementById('tab-1')?.click();

      Swal.fire({
        icon: 'success',
        title: 'Compte créé',
        text: 'Votre compte a été créé avec succès. Vous recevrez un email une fois qu’il sera activé.',
        confirmButtonText: 'OK'
      });
    },
    error: (error) => {
      console.error(error);
      this.isLoading = false;
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Une erreur est survenue lors de la création du compte.',
        confirmButtonText: 'Fermer'
      });
    }
  });
}


  // Getter pour simplifier l'accès aux champs dans le template
  get signInControls() {
    return this.signInForm.controls;
  }

  get signUpControls() {
    return this.signUpForm.controls;
  }
}