import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { AddUserComponent } from '../../dialog/add-user/add-user.component';
import { AddUsersService } from '../../services/add-users.service';
import { MatDialog, MatDialogConfig, MatDialogModule } from '@angular/material/dialog';
import { UserRegistrationModel } from '../../models/registerModel';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-user-role',
  standalone:true,
  imports: [
    CommonModule,
    MatMenuModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './user-role.component.html',
  styleUrl: './user-role.component.css'
})
export class UserRoleComponent implements OnInit{

constructor(
  private userService:AddUsersService,
  private dialog:MatDialog,
  private snackbarService:SnackbarService,
  

){}


ngOnInit(): void {
    this.loadAllUsers()
  }
  
usersList: UserRegistrationModel[] = []; 

  loadAllUsers() {
  this.userService.getUsers().subscribe({
    next: (data) => {
      this.usersList = data;
      console.log("Users fetched successfully:", data);
    },
    error: (err) => {
      this.snackbarService.openSnackBar(err.message, "error");
    }
  });
}


addUser(){
  const dialogConfig = new MatDialogConfig();
  dialogConfig.data = { action: 'add' };
  dialogConfig.width = "700px";
   const dialogRef = this.dialog.open(AddUserComponent, dialogConfig);
    

   dialogRef.componentInstance.onAddUser
}
}
