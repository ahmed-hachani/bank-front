import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { UserResponseDTO } from '../models/UserResponseDTO';
import { UserRoleRequestDTO } from '../models/UserRoleRequestDTO';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { RoleResponseDTO } from '../models/RoleResponseDTO';
import { RoleService } from '../services/role.service';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
})
export class UserDetailsComponent implements OnInit {
  userId!: string;
  user!: UserResponseDTO;
  newRole: string = '';
  roles: RoleResponseDTO[] = [];
  availableRoles: RoleResponseDTO[] = [];
  rolesPage = 0;
  rolesSize = 20; // choose your page size
  totalRoles = 0;
  constructor(
    private route: ActivatedRoute,
    private userService: AuthService,
    private router: Router,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id')!;
    this.loadUser();
    this.loadRoles();
  }

  loadUser() {
    this.userService.getUserById(this.userId).subscribe((data) => {
      this.user = data;
      console.log('user details loaded:', this.user);
       if (this.roles.length) {
      this.filterAvailableRoles();
    }
    });
  }
  loadRoles(page: number = 0) {
    this.roleService.getRoles(page, this.rolesSize).subscribe((data) => {
      this.roles = data.content;
      this.rolesPage = data.number;
      this.totalRoles = data.totalElements;
      console.log('user roles loaded:', this.roles);
      if (this.user) {
      this.filterAvailableRoles();
    }
    });
  }
  toggleStatus() {
    this.userService
      .updateUserStatus(this.userId)
      .subscribe(() => this.loadUser());
  }

  deleteUser() {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.deleteUserById(this.userId).subscribe(() => {
          Swal.fire('Deleted!', 'The user has been deleted.', 'success');
          this.router.navigate(['/admin/users']);
        });
      }
    });
  }

  addRole() {
    const dto: UserRoleRequestDTO = {
      username: this.user.username,
      roleName: this.newRole,
    };
    this.userService.addRoleToUser(dto).subscribe(() => {
      this.newRole = '';
      this.loadUser();
    });
  }

  removeRole(roleName: string) {
    const dto: UserRoleRequestDTO = {
      username: this.user.username,
      roleName: roleName,
    };
    this.userService.removeRoleFromUser(dto).subscribe(() => this.loadUser());
  }
  goBack() {
    this.router.navigate(['/admin/users']);
  }
  filterAvailableRoles() {
  this.availableRoles = this.roles.filter(
    (role) => !this.user.roles.includes(role.name)
  );
}
}
