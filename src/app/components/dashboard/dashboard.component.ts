import { Component, OnInit, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule], 
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'})
export class DashboardComponent implements OnInit {

  ngOnInit(): void {
    
  }
}