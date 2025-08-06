import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';
import { PageResponse } from '../models/pageresponse-users';
import { UserResponseDTO } from '../models/UserResponseDTO';
import { UserRoleRequestDTO } from '../models/UserRoleRequestDTO';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8885/bank/authentication';
  private userUrl = 'http://localhost:8885/bank/users';

  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    const tokenExists = this.hasToken();
    console.log('[AuthService] constructor – token exists:', tokenExists);
    this.loggedIn = new BehaviorSubject<boolean>(tokenExists);
  }
  private getAuthHeaders(): HttpHeaders {
    const Token = localStorage.getItem('Token');
    return new HttpHeaders({ Authorization: `Bearer ${Token}` });
  }
  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('Token', response.jwt);
          console.log('Token set to localStorage:', response.jwt);

          this.loggedIn.next(true);
        }
      })
    );
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.userUrl}/create`, user);
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('Token');
      this.loggedIn.next(false);
    }
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  private hasToken(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const tokenExists = !!localStorage.getItem('Token');
      console.log('[AuthService] hasToken:', tokenExists);
      return tokenExists;
    }
    console.log('[AuthService] hasToken: false (not browser)');
    return false;
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('Token');
    }
    return null;
  }
  getPayload(): any | null {
    const token = localStorage.getItem('Token');
    if (!token) return null;

    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  }

  getUserId(): string | null {
    const payload = this.getPayload();
    return payload?.id || null;
  }

  getUsername(): string | null {
    const payload = this.getPayload();
    return payload?.sub || null;
  }

  getRoles(): string[] {
    const payload = this.getPayload();
    return payload?.roles || [];
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }
  hasAnyRole(roles: string[]): boolean {
    return roles.some((role) => this.getRoles().includes(role));
  }

  getAllUsers(
    page: number,
    size: number
  ): Observable<PageResponse<UserResponseDTO>> {
    const token = localStorage.getItem('Token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    const params = new HttpParams().set('page', page).set('size', size);

    return this.http.get<PageResponse<UserResponseDTO>>(`${this.userUrl}/all`, {
      headers,
      params,
    });
  }

  searchUsers(
    query: string,
    page: number,
    size: number
  ): Observable<PageResponse<UserResponseDTO>> {
    const token = localStorage.getItem('Token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    const params = new HttpParams()
      .set('query', query)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<UserResponseDTO>>(
      `${this.userUrl}/search`,
      {
        headers,
        params,
      }
    );
  }

  getUserById(id: string): Observable<UserResponseDTO> {
    return this.http.get<UserResponseDTO>(`${this.userUrl}/get/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  deleteUserById(id: string): Observable<void> {
    return this.http.delete<void>(`${this.userUrl}/delete/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  updateUserStatus(id: string): Observable<UserResponseDTO> {
    return this.http.get<UserResponseDTO>(`${this.userUrl}/status/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  addRoleToUser(dto: UserRoleRequestDTO): Observable<UserResponseDTO> {
    return this.http.post<UserResponseDTO>(`${this.userUrl}/roles/add`, dto, {
      headers: this.getAuthHeaders(),
    });
  }

  removeRoleFromUser(dto: UserRoleRequestDTO): Observable<UserResponseDTO> {
    return this.http.post<UserResponseDTO>(
      `${this.userUrl}/roles/remove`,
      dto,
      {
        headers: this.getAuthHeaders(),
      }
    );
  }
}
