import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CustomerRequestDTO } from '../models/customer-request.dto';
import { CustomerResponseDTO } from '../models/customer-response.dto';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private apiUrl = 'http://localhost:8886/bank/customers';

  constructor(private http: HttpClient) {}

  createCustomer(dto: CustomerRequestDTO): Observable<CustomerResponseDTO> {
    return this.http.post<CustomerResponseDTO>(`${this.apiUrl}/create`, dto);
  }

  getCustomerById(id: string): Observable<CustomerResponseDTO> {
    return this.http.get<CustomerResponseDTO>(`${this.apiUrl}/get/${id}`);
  }

  getCustomerByCin(cin: string): Observable<CustomerResponseDTO> {
    return this.http.get<CustomerResponseDTO>(`${this.apiUrl}/find/${cin}`);
  }

  getAllCustomers(page: number = 0, size: number = 9): Observable<any> {
    return this.http.get(`${this.apiUrl}/list`, {
      params: { page: page.toString(), size: size.toString() }
    });
  }

  searchCustomers(keyword: string = '', page: number = 0, size: number = 9): Observable<any> {
    return this.http.get(`${this.apiUrl}/search`, {
      params: { keyword, page: page.toString(), size: size.toString() }
    });
  }

  updateCustomer(id: string, dto: CustomerRequestDTO): Observable<CustomerResponseDTO> {
    return this.http.put<CustomerResponseDTO>(`${this.apiUrl}/update/${id}`, dto);
  }

  deleteCustomerById(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
