import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class leaderboardService {
  private url = environment.apiUrl;
  
  constructor(private httpClient:HttpClient){}


  getLeaderboard(): Observable<any> {
    console.log('API Call started to:', `${this.url}/match-stats/leaderboard`);
    return this.httpClient.get(`${this.url}/match-stats/leaderboard`).pipe(
      catchError(error => {
        console.error('Backend se data nahi mila:', error);
        return throwError(() => new Error('Server connectivity issue'));
      })
    );
  }
}