import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { M001ViewerComponent } from './viewer/m001-viewer.component';
import { M001Service } from './service/m001.service';

const routes: Routes = [
  { path: '', component: M001ViewerComponent }
];

@NgModule({
  declarations: [
    M001ViewerComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ],
  providers: [
    M001Service
  ]
})
export class M001Module { }
