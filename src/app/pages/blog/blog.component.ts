import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { Router } from '@angular/router'; // Ajoutez cette importation
import { RouterModule } from '@angular/router'; // Pour utiliser routerLink dans le template

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './Blog.component.html',
  styleUrls: ['./Blog.component.scss'],
  imports: [CommonModule, CarouselModule, RouterModule] // Ajoutez RouterModule
})
export class BlogComponent {
  constructor(private router: Router) {} // Injectez le Router

  // Méthode pour la navigation programmatique (optionnelle)
  navigateToSimulation() {
    this.router.navigate(['/simulation1']);
        this.router.navigate(['/login']);


  }
}