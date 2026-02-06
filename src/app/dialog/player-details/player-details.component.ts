import { Component, EventEmitter, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { PlayersService } from '../../services/players.service';
import { SnackbarService } from '../../services/snackbar.service';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { PlayerProfileModel } from '../../models/players.model';
import { MatButtonModule } from '@angular/material/button';
import { globalConstraint } from '../../globalConstraint';

@Component({
  selector: 'app-player-details',
  standalone: true,
  imports: [
    MatDialogActions,
    CommonModule,
    MatDialogContent,
    MatIcon,
    MatDialogModule, 
  MatButtonModule
  ],
  templateUrl: './player-details.component.html',
  styleUrl: './player-details.component.css'
})
export class PlayerDetailsComponent implements OnInit {
  profileData?: PlayerProfileModel;
  isLoading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PlayerProfileModel,
    public dialogRef: MatDialogRef<PlayerDetailsComponent>
  ) {}

  ngOnInit(): void {
    console.log("Dialog Data:", this.data);
    
  }
}

