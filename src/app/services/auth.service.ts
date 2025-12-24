import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private baseUrl = 'https://localhost:7107/api/auth'; // backend URL

  constructor(private http: HttpClient) {}

 login(data: any) {
  return this.http.post<any>(
    `${this.baseUrl}/login`,
    data
  );
}


  signup(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }
}
