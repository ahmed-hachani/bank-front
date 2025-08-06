import { Component, OnInit } from '@angular/core';
import { InterestrateService } from '../../services/interestrate.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-interest-rate',
    standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './interest-rate.component.html',
  styleUrl: './interest-rate.component.css'
})
export class InterestRateComponent implements OnInit {
  rate: number = 0;
message = '';
constructor(private ocrService: InterestrateService) {}
  ngOnInit(): void {
    this.ocrService.getInterestRate().subscribe(rate => this.rate = rate);
  }


saveRate(): void {
  this.ocrService.updateInterestRate(this.rate).subscribe(() => {
    this.message = 'Taux mis à jour avec succès.';
  });
}

}
