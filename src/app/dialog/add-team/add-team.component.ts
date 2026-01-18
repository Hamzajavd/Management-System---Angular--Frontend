

import { Component, EventEmitter, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatchService } from '../../services/match.service';
import { SnackbarService } from '../../services/snackbar.service';
import { globalConstraint } from '../../globalConstraint';
import { MatIcon } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-add-team',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIcon,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
    
  ],
  templateUrl: './add-team.component.html',
  styleUrl: './add-team.component.css'
})
export class AddTeamComponent implements OnInit {
  onAddTeam = new EventEmitter();
  onEditTeam = new EventEmitter();
  addForm!: FormGroup;
  dialogAction: string = "Add";
  action: string = "Add";
  responseMessage: any;
  imagePreview: string | null = null;
  matchId: any

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    private formBuilder: FormBuilder,
    private matchService: MatchService,
    private snackbarService: SnackbarService,
    public dialogRef: MatDialogRef<AddTeamComponent>


  ) { }

  private combineDateTime(dateValue: any, timeValue: string): string {
  if (!dateValue || !timeValue) return '';
  const date = new Date(dateValue);
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  
  // timeValue "18:00" format mein hogi, hum usey seedha use karenge
  return `${year}-${month}-${day} ${timeValue}:00`;
}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      opponent_team: ['', [Validators.required]],
      match_date: ['', [Validators.required]],
      match_time: ['18:00', [Validators.required]],
      venue: ['', [Validators.required]],
      match_type: ['', [Validators.required]],
      status: ['Upcoming', [Validators.required]],
      opponent_team_logo: ['', [Validators.required]]
    });

    if (this.dialogData.action === 'edit') {
      this.dialogAction = "Edit";
      this.action = "Update";

      this.matchId = this.dialogData.data.match_id;
      this.addForm.patchValue(this.dialogData.data);

      this.imagePreview = this.dialogData.data.opponent_team_logo;
    }
  }

  selectedFile: File | null = null;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  handleSubmit() {
    if (this.action === 'Update') {
      this.edit();
    } else {
      this.add();
    }
  }

    add() {
      const formData = this.addForm.value;
      const rawDate = new Date(formData.match_date);
    const formattedDate = this.combineDateTime(formData.match_date, formData.match_time);
      const postData = new FormData();
    postData.append('opponent_team', formData.opponent_team);
    postData.append('match_date', formattedDate);
    postData.append('venue', formData.venue);
    postData.append('match_type', formData.match_type);
    postData.append('status', formData.status);
    
    
    if (this.selectedFile) {
      postData.append('opponent_team_logo', this.selectedFile);
    }

      this.matchService.addMatch(postData).subscribe({
        next: (response: any) => {
          this.dialogRef.close();
          this.onAddTeam.emit();
          this.snackbarService.openSnackBar(response.message, "success");
        },
        error: (error) => {
          this.responseMessage = error.error?.message || globalConstraint.genericError;
          this.snackbarService.openSnackBar(this.responseMessage, globalConstraint.error);
        }
      });
    }


  edit() {
   const formData = this.addForm.value;
  const formattedDate = this.combineDateTime(formData.match_date, formData.match_time);


  const postData = new FormData();
  postData.append('match_id', this.matchId);
  postData.append('opponent_team', formData.opponent_team);
  postData.append('match_date', formattedDate);
  postData.append('venue', formData.venue);
  postData.append('match_type', formData.match_type);
  postData.append('status', formData.status);

   if (this.selectedFile) {
    postData.append('opponent_team_logo', this.selectedFile);
  } else {
    // Agar image change nahi ki, toh purana filename string ki tarah bhej dein
    postData.append('opponent_team_logo', this.dialogData.data.opponent_team_logo);
  }

    this.matchService.editMatch(postData).subscribe({
      next: (response: any) => {
        this.dialogRef.close();
        this.onAddTeam.emit();
        this.snackbarService.openSnackBar(response.message, "success");
      },
      error: (error) => {
        console.error("Backend Error:", error);
        this.snackbarService.openSnackBar(error.error?.message || "Update failed", "error");
      }
    });
  }
}