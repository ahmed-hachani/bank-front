import { Component } from '@angular/core';
import { MainLayoutComponent } from '../../layouts/main-layout.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [MainLayoutComponent],
  template: `<app-main-layout></app-main-layout>`
})
export class DashboardLayoutComponent {}
