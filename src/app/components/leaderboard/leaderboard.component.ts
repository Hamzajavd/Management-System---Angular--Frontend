import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { leaderboardService } from '../../services/leaderboard.service';
import { MatIconModule } from '@angular/material/icon';

interface PlayerStats {
  player_name: string;
  photo: string | null;
  jersey_number: number;
  total_goals: number;
  total_assists: number;
  red_cards: number;
  yellow_cards: number;
}

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.css'
})
export class LeaderboardComponent implements OnInit {
  private lbService = inject(leaderboardService);

  players: PlayerStats[] = [];
  topThree: (PlayerStats | null)[] = [];
  remainingPlayers: PlayerStats[] = [];
  statsCards: any[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.lbService.getLeaderboard().subscribe({
      next: (data) => {
        if (data && Array.isArray(data)) {
          this.players = data;
          const [first, second, third] = data;
          this.topThree = [
            second || null, // Rank 2
            first || null,  // Rank 1
            third || null   // Rank 3
          ];

          this.remainingPlayers = data.slice(3);
          this.generateStats(data);
        }
      },
      error: (err) => console.error("API Error:", err)
    });
  }

  generateStats(data: PlayerStats[]) {
    const totals = data.reduce((acc, p) => ({
      goals: acc.goals + Number(p.total_goals),
      assists: acc.assists + Number(p.total_assists),
      red: acc.red + Number(p.red_cards)
    }), { goals: 0, assists: 0, red: 0 });

    this.statsCards = [
      { title: 'Total Goals', value: totals.goals, color: '#ef4444', icon: 'sports_soccer' },
      { title: 'Total Assists', value: totals.assists, color: '#3b82f6', icon: 'handshake' },
      { title: 'Red Cards', value: totals.red, color: '#b91c1c', icon: 'style' }
    ];
  }
}