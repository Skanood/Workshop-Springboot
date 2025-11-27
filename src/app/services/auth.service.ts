import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class AuthService {
private apiUrl = 'http://localhost:8080/api/auth';
private tokenKey = 'jwtToken';
constructor(private http: HttpClient) {}
login(data: { username: string; password: string }) {
  return this.http.post<{ token: string }>(
    'http://localhost:8080/api/auth/login',
    data
  );
}

register(user: { username: string; password: string }) {
return this.http.post(`${this.apiUrl}/register`, user);
}
saveToken(token: string) {
localStorage.setItem(this.tokenKey, token);
}
getToken() {
return localStorage.getItem(this.tokenKey);
}
isAuthenticated(): boolean {
return !!this.getToken();
}
logout() {
localStorage.removeItem(this.tokenKey);
}
}