import { Injectable } from '@angular/core';
import { environment, Environment } from '../../environment/environment';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserRegistrationModel } from '../models/registerModel';
@Injectable({
  providedIn: 'root'
})
export class AddUsersService {

  url = environment.apiUrl

  constructor(
    private httpClient:HttpClient,
  ) { }


  registerUser(data: any): Observable<UserRegistrationModel> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders()
    .set('Content-Type', "application/json")
    .set('Authorization', `Bearer ${token}`);

  return this.httpClient.post<UserRegistrationModel>(`${this.url}/user/register`, data, { headers }).pipe(
    catchError((error) => {
      console.error("API Error:", error);
      return throwError(() => new Error('User Already Exists'));
    })
  );
}

getUsers(): Observable<UserRegistrationModel[]>{
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders()
 .set('Content-Type', "application/json")
 .set('Authorization', `Bearer ${token}`);
 return this.httpClient.get<UserRegistrationModel[]>(`${this.url}/user/all-users`, {headers}).pipe(
    catchError((error) => {
      console.error("API Error:", error);const errorMsg = error.error?.message || 'Data didn\'t fetch';
      return throwError(() => new Error(errorMsg));
    })
  );
}

}


