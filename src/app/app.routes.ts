import { Routes, RouterModule} from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { loginComponent } from './components/login/login.component';
import { RouteGuardService } from './services/route-guard.service';
import { DashboardComponent } from './components/dashboard/dashboard.component';

 export const routes: Routes = [
  
  { path: '', component: loginComponent },

  {
    path: 'dashboard',
    component: MainLayoutComponent,
    canActivate: [RouteGuardService],
    data: { expectedRole: ['admin', 'user'] }, 
    children: [
      
      {
        path: 'leaderboard',
        loadComponent: () => import('./components/leaderboard/leaderboard.component').then(m => m.LeaderboardComponent),
        canActivate:[RouteGuardService],
        data: { expectedRole: ['admin', 'user'] } 
      },
      {
        path: 'manage-matches', 
        loadComponent: () => import('./components/matches/matches.component').then(m => m.MatchesComponent),
        canActivate:[RouteGuardService],
        data: { expectedRole: ['admin', 'user'] } 
      },
      {
        path: 'players', 
        loadComponent: () => import('./components/player-management/player-management.component').then(m => m.PlayerManagementComponent),
        canActivate:[RouteGuardService],
        data: { expectedRole: ['admin', 'user'] } 
      },
      {
        path: 'users', 
        loadComponent: () => import('./components/user-role/user-role.component').then(m => m.UserRoleComponent),
        canActivate:[RouteGuardService],
        data: { expectedRole: ['admin', 'user'] } 
      }
    ]
  },


  {path:'**', component: DashboardComponent }
];


