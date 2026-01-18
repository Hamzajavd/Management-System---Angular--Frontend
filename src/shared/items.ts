import { Injectable } from '@angular/core';

export interface Menu {
  state: string;
  name: string;
  icon: string;
  role: string;
}

const MENUITEMS = [
  { state: 'dashboard', name: 'Dashboard', icon: 'dashboard', role: '' },
  { state: 'leaderboard', name: 'Leaderboard', icon: 'signal_cellular_alt', role: '' },
  { state: 'manage-matches', name: 'Matches', icon: 'sports_soccer', role: 'admin' },
  { state: 'users', name: 'System Users', icon: 'people', role: 'admin' },
  { state: 'settings', name: 'Configuration', icon: 'settings', role: 'admin' },
  
 
];

@Injectable({
  providedIn: 'root'
})
export class MenuItems {
  getMenuitem(): Menu[] {
    return MENUITEMS;
  }
}