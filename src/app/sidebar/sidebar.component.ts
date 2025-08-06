import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  parametrageOpen = false;


  // Add any necessary properties or methods for the sidebar component here
  constructor(public authService: AuthService) {
    console.log('SidebarComponent initialized');
  }
   hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }
toggleParametrageDropdown(): void {
  this.parametrageOpen = !this.parametrageOpen;
}
  hasAnyRole(roles: string[]): boolean {
    return this.authService.hasAnyRole(roles);
  }
}
