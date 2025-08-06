import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CreditRequest } from '../models/credit-request.entity';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OcrService {
  private apiUrl = 'http://localhost:8886/bank/api/ocr'; 

  constructor(private http: HttpClient) {}

  uploadDocxWithCin(file: File, cinFile: File, userId: string): Observable<CreditRequest> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId); 
    formData.append('cinImage', cinFile);

    return this.http.post<CreditRequest>(`${this.apiUrl}/upload-docx`, formData);
  }

  getCreditRequestsByUserId(userId: string): Observable<CreditRequest[]> {
    return this.http.get<CreditRequest[]>(`${this.apiUrl}/user/${userId}`);
  }

  getCreditRequestById(id: string): Observable<CreditRequest> {
    return this.http.get<CreditRequest>(`${this.apiUrl}/${id}`);
  }
    reviewManualRequest(id: number, accept: boolean): Observable<CreditRequest> {
    const params = new HttpParams().set('accept', accept);
    return this.http.put<CreditRequest>(`${this.apiUrl}/manual-review/${id}`, null, { params });
  }

  validateFinalDecision(id: number, approve: boolean): Observable<CreditRequest> {
    const params = new HttpParams().set('approve', approve);
    return this.http.put<CreditRequest>(`${this.apiUrl}/final-decision/${id}`, null, { params });
  }
  getAllRequests(): Observable<CreditRequest[]> {
  return this.http.get<CreditRequest[]>(`${this.apiUrl}`);
}
}
