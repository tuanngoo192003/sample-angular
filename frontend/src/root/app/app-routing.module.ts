import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./module/h001.module/h001.module').then(m => m.H001Module)
  },
  {
    path: 'message-board',
    loadChildren: () => import('./module/m001.module/m001.module').then(m => m.M001Module)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
