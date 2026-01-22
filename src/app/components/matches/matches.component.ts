import { Component, OnInit, signal, inject } from '@angular/core';
import { MatchService } from '../../services/match.service';
import { CommonModule } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from "@angular/material/menu";
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialogConfig, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { AddTeamComponent } from '../../dialog/add-team/add-team.component';
import { Router } from '@angular/router';


@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule,
    MatIcon, MatMenuModule, MatDialogModule],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent implements OnInit {
  private matchService = inject(MatchService);
  
  constructor(
    private snackbarService:SnackbarService,
    // private dialogRef: MatDialogRef<MatchesComponent>
    private dialog: MatDialog,
    private router:Router
  ){}




    matchData = signal<any[]>([]);

  ngOnInit(): void {
    this.allMatches();
  }

  allMatches() {
  this.matchService.getAllMatches().subscribe({
    next: (response: any) => {
      // Check if response is the array directly or contains an array
      this.matchData.set(response);
    },
    error: (err) => {
      this.matchData.set([]);
      this.snackbarService.openSnackBar("Could not load matches", "error");
    }
  });
}


  updateStatus(id: number, newStatus: string) {
  this.matchService.updateMatchStatus(id, newStatus).subscribe({
    next: (res) => {
      this.snackbarService.openSnackBar(res.message, "success");
      this.allMatches(); // Table refresh karein
    },
    error: (err) => {
      this.snackbarService.openSnackBar("Update failed", "error");
    }
  });
}

onChangeStatus(id: number, newStatus: string) {
  // Console for debugging
  console.log(`Updating Match ${id} to ${newStatus}`);
  
  this.matchService.updateMatchStatus(id, newStatus).subscribe({
    next: (response) => {
      this.snackbarService.openSnackBar(response.message, "success");
      this.allMatches(); 
    },
    error: (err) => {
      console.error(err);
      this.snackbarService.openSnackBar("Failed to update status", "error");
    }
  });
}


addMatch() {
  const dialogConfig = new MatDialogConfig();
  dialogConfig.data = { action: 'add' };
  dialogConfig.width = "550px";

  const dialogRef = this.dialog.open(AddTeamComponent, dialogConfig);
  
  // Refresh table when event emits
  dialogRef.componentInstance.onAddTeam.subscribe(() => {
    this.allMatches();
  });
} 


edit(values:any){
  const dialogConfig = new MatDialogConfig();
  dialogConfig.data ={
    action: 'edit',
    data: values
  }

  dialogConfig.width = '600px';
  const dialogRef = this.dialog.open(AddTeamComponent, dialogConfig);
  this.router.events.subscribe(() => {
    dialogRef.close();
  });

  const sub = dialogRef.componentInstance.onEditTeam.subscribe({
    next: (response:any) => {
      this.allMatches();
    },
  })
}


delete(data:any){
  const id = data.match_id
  this.matchService.deleteMatch(id).subscribe({
    next: (response: any) => {
      this.snackbarService.openSnackBar(response.message, "success");
      this.allMatches();
    },
     error: (err) => {
      console.error(err);
      this.snackbarService.openSnackBar("Failed to delete match", "error");
    }
  })
}
}