import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MenuItems } from '../../../../shared/items'; // Path sahi karlein
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatListModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  tokenPayload: any;
  userRole: string | null = '';

  constructor(public menuItems: MenuItems) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        this.tokenPayload = jwtDecode(token);
        // Local storage se role lein ya token payload se
        this.userRole = localStorage.getItem('role') || this.tokenPayload.role;
        console.log("Sidebar User Role:", this.userRole);
      } catch (error) {
        console.error("Error decoding token in sidebar", error);
      }
    }
  }
}