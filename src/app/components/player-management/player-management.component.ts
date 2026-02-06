import { Router } from "@angular/router";
import { PlayerModel, PlayerProfileModel } from "../../models/players.model";
import { SnackbarService } from "../../services/snackbar.service";
import { PlayersService } from "../../services/players.service";
import { MatDialog, MatDialogConfig } from "@angular/material/dialog";
import { Component, OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MatMenu, MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { PlayerDetailsComponent } from "../../dialog/player-details/player-details.component";



@Component({
  selector: 'player-management',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './player-management.component.html',
  styleUrl: './player-management.component.css'
})

export class PlayerManagementComponent implements OnInit {


  players = signal<PlayerModel[]>([]);
  role: string = '';
  readonly baseUrl = 'http://localhost:8080/'
  readonly defaultImg = 'assets/images/default-player.png';

  constructor(
    private router: Router,
    private snackbarService: SnackbarService,
    private playerService: PlayersService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.role = localStorage.getItem('role') || 'user';
    this.allPlayers();
    
  }

  allPlayers() {
    this.playerService.player().subscribe({
      next: (response: PlayerModel[]) => {
        this.players.set(response);
        console.log("Players Data:", response);
      },
      error: (err: any) => {
        this.players.set([]);
        this.snackbarService.openSnackBar("Could not load players", "error");
      }
    });
  }

  handleImageError(event: any) {
  event.target.src = this.defaultImg;
}


playersData(id: any) {
  this.playerService.completeDetails(id).subscribe({
    next: (response: PlayerProfileModel) => {
      
      this.dialog.open(PlayerDetailsComponent, {
        width: '650px',
        data: response, // Poora nested object {info, history} bhej diya
        panelClass: 'custom-dialog-container'
      });
    },
    error: (err) => {
      this.snackbarService.openSnackBar("Player details loading failed!", "error");
    }
  });
}


edit(){

}


delete(){}

}