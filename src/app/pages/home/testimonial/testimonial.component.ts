import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class TestimonialComponent {
  @Input() testimonials: any[] = [];
}
