import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatGridListModule } from '@angular/material/grid-list'; // Example Material Module
import { DashboardComponent } from './dashboard.component';
import { DashboardRoutingModule } from './dashboard.routing.module';

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    MatGridListModule,
    DashboardComponent,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }