import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { Observable, catchError, throwError } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private url = environment.apiUrl;
  private http = inject(HttpClient);

  getLatestMatch(): Observable<any> {
    return this.http.get(`${this.url}/match-stats/latest`).pipe(
      catchError(error => {
        console.error('Backend se data nahi mila:', error);
        return throwError(() => new Error('Server connectivity issue'));
      })
    );
  }


 getAllMatches(): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  
  return this.http.get('http://localhost:8080/match/all-matches', { headers }).pipe(
    catchError((error) => {
      console.error("Full Error Object:", error);
      return throwError(() => new Error('Server connectivity issue'));
    })
  );
}

updateMatchStatus(id: number, status: string): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  
  return this.http.patch(`http://localhost:8080/match/update-status/${id}`, { status }, { headers });
}


addMatch(data: any): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });

  return this.http.post(`${this.url}/match/add`, data, { headers });
}

  editMatch(data:any){
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.patch(`${this.url}/match/update`, data, { headers });
  }

  deleteMatch(id: any){
     const token =localStorage.getItem('token')
     const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
     });

     return this.http.delete(`${this.url}/match/delete-match/${id}`, {headers});
  }
}