import { Component, EventEmitter, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // Zaruri imports
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { AddUsersService } from '../../services/add-users.service';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption, MatOptionModule } from '@angular/material/core';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-add-user',
  standalone: true, 
  imports: [
    ReactiveFormsModule, 
   CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormField,
    MatInputModule,
    MatButtonModule,
    MatIcon,
    MatSelectModule,
    MatMenuModule
    
], 
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent implements OnInit {
  onAddUser = new EventEmitter();
  onEditUser = new EventEmitter();
  addForm!: FormGroup;
  dialogAction: string = "Add";
  action: string = "Add";

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private fb: FormBuilder, 
    private snackbarService: SnackbarService,
    private dialogRef: MatDialogRef<AddUserComponent>, 
    private userService: AddUsersService
  ) {}

  ngOnInit(): void {
  this.addForm = this.fb.group({
    full_name: [null, [Validators.required]],
    email: [null, [Validators.required, Validators.email]],
    role: [null, [Validators.required]],
    age: [null],
    position: [null],
    jersey_number: [null],
    password: ['123456'] // Default password ya hidden field
  });

  if (this.dialogData && this.dialogData.action === 'Edit') {
    this.dialogAction = "Edit";
    this.action = "Update";
    this.addForm.patchValue(this.dialogData.data);
  }
}

  handleSubmit() {
    if (this.dialogAction === "Edit") {
      this.edit();
    } else {
      this.registerUser();
    }
  }

  registerUser() {
    const formData = this.addForm.value;
    this.userService.registerUser(formData).subscribe({
      next: (response: any) => {
        this.dialogRef.close();
        this.onAddUser.emit();
        this.snackbarService.openSnackBar("User Added Successfully", "success");
      },
      error: (error) => {
        this.snackbarService.openSnackBar(error.error?.message || "Something went wrong", "error");
      }
    });
  }

  edit() {

  }
}