import { Injectable, computed, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../environment/environment';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private url = environment.apiUrl;

  // Signal jo user ka data (ya token) hold karega
  currentUser = signal<any>(null);

  // Computed value jo check karegi ke user login hai ya nahi
  isauthenticated = computed(() => {
    const user = this.currentUser();
    return !!user; // Agar user null nahi hai toh true dega
  });

  constructor(private httpClient: HttpClient, private router: Router) {
    
    const token = localStorage.getItem('token');
    if (token) {
      try {
        this.currentUser.set(token); 
      } catch (e) {
        localStorage.clear();
      }
    }
  }

  loginApi(data: any) {
    return this.httpClient.post(`${this.url}/user/login`, data, {
      headers: new HttpHeaders().set('Content-Type', "application/json")
    }).pipe(
      tap((response: any) => {
        if (response && response.token) {
          localStorage.setItem('token', response.token);
          // ✅ Response ya Token set karein taake isauthenticated() true ho jaye
          this.currentUser.set(response.token);
        }
      })
    );
  }

  checkToken() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.httpClient.get(this.url + "/user/checkToken", { headers });
  }

  logout() {
    localStorage.clear();
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}