import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { H001ViewerComponent } from './viewer/h001-viewer.component';

const routes: Routes = [
  { path: '', component: H001ViewerComponent }
];

@NgModule({
  declarations: [
    H001ViewerComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class H001Module { }
