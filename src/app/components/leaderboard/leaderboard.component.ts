import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { leaderboardService } from '../../services/leaderboard.service';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.css'
})
export class LeaderboardComponent implements OnInit {

  
  private lbService = inject(leaderboardService);
  
  topThree: any[] = []; // Rank 2, 1, 3 for podium
  remainingPlayers: any[] = [];
  statsCards: any[] = [];
  players: any[] = [];

  

  ngOnInit() {
  //   this.topThree = [
  //   { player_name: 'Player 2', total_goals: 10 },
  //   { player_name: 'Player 1', total_goals: 15 },
  //   { player_name: 'Player 3', total_goals: 5 }
  // ];
    this.loadData();
  }

 loadData() {
  this.lbService.getLeaderboard().subscribe({
    next: (data) => {
      console.log("Podium Data:", data);
      if (data && data.length > 0) {
        this.players = data;
        
        // Image jaisa logic: Rank 1 center mein, Rank 2 left, Rank 3 right
        // Hum manually array set karenge positions ke liye
        this.topThree = [
          data[1] ? data[1] : null, // Left (Rank 2)
          data[0] ? data[0] : null, // Center (Rank 1)
          data[2] ? data[2] : null  // Right (Rank 3)
        ];

        this.remainingPlayers = data.length > 3 ? data.slice(3) : [];
        this.generateStats(data);
      }
    }
  });
}
  generateStats(data: any[]) {
    const goals = data.reduce((s, p) => s + Number(p.total_goals), 0);
    const assists = data.reduce((s, p) => s + Number(p.total_assists), 0);

    this.statsCards = [
      { title: 'Total Goals', value: goals, color: '#ec4d37' },
      { title: 'Total Assists', value: assists, color: '#2196f3' }
    ];
  }
}