// Servicio de autenticación: se comunica con el backend Spring Boot
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SsoRequest {
   ssoToken: string;
}

export interface LoginResponse {
  token: string;
}

export interface SsoResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';
  private ssoToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';

  constructor(private http: HttpClient) { }

  // Envía credenciales al endpoint de login
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(catchError(this.handleError));
  }

  // Solicita inicio de sesión mediante SSO, enviando el token simulado
   ssoLogin(): Observable<SsoResponse> {
      const payload: SsoRequest = { ssoToken: this.ssoToken };
      return this.http.post<SsoResponse>(`${this.apiUrl}/sso`, payload)
        .pipe(catchError(this.handleError));
    }

  // Manejo centralizado de errores HTTP
  private handleError(error: HttpErrorResponse) {
    let message = 'Ocurrió un error inesperado';
    if (error.error instanceof ErrorEvent) {
      message = `Error de red: ${error.error.message}`;
    } else {
      message = error.error?.message || `Error del servidor (${error.status})`;
    }
    return throwError(() => new Error(message));
  }
}
