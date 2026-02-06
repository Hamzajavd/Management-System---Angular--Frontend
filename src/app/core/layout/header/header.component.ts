import { Component, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatNavList } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from "@angular/router";
import { AddUsersService } from '../../../services/add-users.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AddUserComponent } from '../../../dialog/add-user/add-user.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    RouterModule,
    MatDividerModule,
    MatButtonModule,
    
    MatMenuModule
],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();


constructor(
  private registerUsers:AddUsersService,

){}


  userPhoto: string | null = null;


  ngOnInit() {
    
    const storedPhoto = localStorage.getItem('user_img');
    this.userPhoto = storedPhoto ? storedPhoto : null;
  }


  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  logout() {
    localStorage.clear();
    window.location.reload(); // Ya router.navigate use karein
  }



  
}