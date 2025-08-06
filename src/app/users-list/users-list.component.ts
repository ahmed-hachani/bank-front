import { Component, OnInit, ViewChild } from '@angular/core';
import { PageEvent, MatPaginator } from '@angular/material/paginator';
import { CommonModule } from '@angular/common'; 
import { MatTableModule } from '@angular/material/table';  
import { MatPaginatorModule } from '@angular/material/paginator';  
import { AuthService } from '../services/auth.service';
import { UserResponseDTO } from '../models/UserResponseDTO';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSortModule } from '@angular/material/sort';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-users-list',
  standalone: true,  
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],

  imports: [
    CommonModule,  
    MatTableModule, 
    MatPaginatorModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    FormsModule,
    RouterModule
  ]
})
export class UsersListComponent implements OnInit {
  users: UserResponseDTO[] = [];
displayedColumns: string[] = ['username', 'email', 'roles', 'enabled', 'actions'];

  totalItems = 0;
  pageSize = 10;
  currentPage = 0;
  currentSearch = '';

  constructor(private userService: AuthService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    if (this.currentSearch.trim()) {
      this.userService.searchUsers(this.currentSearch, this.currentPage, this.pageSize).subscribe(data => {
        this.users = data.content;
        this.totalItems = data.totalElements;
      });
    } else {
      this.userService.getAllUsers(this.currentPage, this.pageSize).subscribe(data => {
        this.users = data.content;
        this.totalItems = data.totalElements;
      });
    }
  }

  onSearch(event: any): void {
    this.currentSearch = event.target.value.trim();
    this.currentPage = 0;
    this.fetchUsers();
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.fetchUsers();
  }
}

