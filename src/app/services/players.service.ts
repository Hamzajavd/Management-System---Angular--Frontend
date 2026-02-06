import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import {PlayerModel, PlayerProfileModel} from '../models/players.model'

@Injectable({
  providedIn: 'root'
})
export class PlayersService {

  private url = environment.apiUrl;
  private http = inject(HttpClient);

  constructor(

  ) { }

  player(): Observable<PlayerModel[]> {

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);


    return this.http.get<PlayerModel[]>(`${this.url}/user/players`, { headers }).pipe(
      catchError(error => {

        if (error.status === 401) {
        console.error('Session Expired!');
      }
        console.error('Backend se data nahi mila:', error);
        return throwError(() => new Error('Server connectivity issue'));
      })
    )
  }

  
completeDetails(id: number): Observable<PlayerProfileModel> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  const url = `http://localhost:8080/player/profile/${id}`; 
  
  return this.http.get<PlayerProfileModel>(url, { headers }).pipe(
    catchError((error) => {
      console.error("API Error:", error);
      return throwError(() => new Error('Profile fetch karne mein masla hua.'));
    })
  );
}
}


