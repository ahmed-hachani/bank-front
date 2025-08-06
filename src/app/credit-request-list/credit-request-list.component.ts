import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OcrService } from '../services/ocr.service';
import { AuthService } from '../services/auth.service';
import { CreditRequest } from '../models/credit-request.entity';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { data } from 'jquery';

@Component({
  selector: 'app-credit-request-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatIconModule
  ],
  templateUrl: './credit-request-list.component.html',
   styleUrls: ['./credit-request-list.component.css']
})
export class CreditRequestListComponent implements OnInit {
  userId: string | null = null;
  dataSource: MatTableDataSource<CreditRequest> = new MatTableDataSource<CreditRequest>();
  displayedColumns: string[] = [
    'applicantName',
    'requestedAmount',
    'requestedDuration',
    'status',
    'finalDecision',
    'actions'
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private ocrService: OcrService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserId();
    if (this.userId) {
      this.ocrService.getCreditRequestsByUserId(this.userId).subscribe({
  next: (data: CreditRequest[]) => {
    this.dataSource = new MatTableDataSource<CreditRequest>(data); // ✅ Correct
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  },
  error: () => {
    this.dataSource = new MatTableDataSource<CreditRequest>([]);
  }
});
    }
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  viewDetails(id: number): void {
    this.router.navigate(['/client/credit-request', id]);
  }

  onRowSelect(event: any): void {
    const id = event?.data?.id || event?.row?.id;
    if (id) {
      this.viewDetails(id);
    }
  }
}
