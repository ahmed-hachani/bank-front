import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

// Import all used standalone components
import { PreloaderComponent } from './preloader/preloader.component';
import { OffcanvasMenuComponent } from './offcanvas-menu/offcanvas-menu.component';
import { HeroComponent } from './hero/hero.component';
import { HomeAboutComponent } from './home-about/home-about.component';
import { LoanServicesComponent } from './loan-services/loan-services.component';
import { ChooseComponent } from './choose/choose.component';
import { TestimonialComponent } from './testimonial/testimonial.component';
import { CounterComponent } from './counter/counter.component';
import { CallComponent } from './call/call.component';
import { LatestBlogComponent } from './latest-blog/latest-blog.component';
import { ContactWidgetComponent } from './contact-widget/contact-widget.component';
import { FooterComponent } from './footer/footer.component';
import { SearchModelComponent } from './search-model/search-model.component';
import { HeaderComponent } from "./header/header.component";
@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [
    CommonModule,
    CarouselModule,
    RouterModule,
    PreloaderComponent,
    OffcanvasMenuComponent,
    HeroComponent,
    HomeAboutComponent,
    LoanServicesComponent,
    ChooseComponent,
    TestimonialComponent,
    CounterComponent,
    CallComponent,
    LatestBlogComponent,
    ContactWidgetComponent,
    FooterComponent,
    SearchModelComponent,
    HeaderComponent
]
})
export class HomeComponent {
  testimonials = [
    {
      img: 'assets/img/testimonial/testimonial-1.png',
      name: 'Samar Beji',
      role: 'Client',
      text: "Un service absolument impeccable ! J'ai apprécié la transparence totale et l'accompagnement attentionné et rassurant de l'équipe. Aucune mauvaise surprise, juste une solution de financement adaptée à mes besoins. Je reviendrai sans hésiter"
    },
    {
      img: 'assets/img/testimonial/testimonial-2.png',
      name: 'Bahe kefi',
      role: 'Client',
      text: "J'ai pu obtenir mon prêt rapidement et sans complications. Merci pour cette plateforme efficace et sécurisée !"
    },
    {
      img: 'assets/img/testimonial/testimonial-3.png',
      name: 'kalthoum Moussa',
      role: 'Client',
      text: "J'avais du mal à trouver un prêt adapté à ma situation, mais ici, j'ai trouvé une solution rapide et efficace. Merci pour votre professionnalisme"
    },
    {
      img: 'assets/img/testimonial/testimonial-2.png',
      name: 'Ahmed chouikha',
      role: 'Client',
      text: "J'ai comparé plusieurs services avant de choisir celui-ci, et je ne regrette pas ! Une plateforme moderne, intuitive et surtout un suivi personnalisé."
    }
  ];

  constructor(private router: Router) {} // Injectez le Router

  // Méthode pour la navigation programmatique (optionnelle)
  navigateToSimulation() {
    this.router.navigate(['/simulation1']);
  }
}