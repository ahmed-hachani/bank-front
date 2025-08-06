import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InterestrateService {
  private apiUrl = 'http://localhost:8886/bank/api/interest-rate'; // Adjust as needed

  constructor(private http: HttpClient) { }
  getInterestRate(): Observable<number> {
      const Token = localStorage.getItem('Token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${Token}`
    });
  return this.http.get<number>(this.apiUrl, { headers });
}

updateInterestRate(rate: number): Observable<any> {
  const Token = localStorage.getItem('Token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${Token}`
  });
  return this.http.put(this.apiUrl + '?rate=' + rate, {}, { headers });
}
}
