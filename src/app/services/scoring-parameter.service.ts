import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScoringParameterService {

 private apiUrl = 'http://localhost:8886/bank/scoring-parameters';
 private thresholdUrl = 'http://localhost:8886/bank/score-thresholds';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  create(param: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, param);
  }

  update(id: number, param: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, param);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
   getThresholds(): Observable<any> {
    return this.http.get<any>(this.thresholdUrl);
  }

  saveThresholds(data: any): Observable<any> {
    return this.http.post(this.thresholdUrl, data);
  }
}
