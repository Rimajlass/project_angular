import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListConfComponent } from './list-conf/list-conf.component';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: 'app', component: HomeComponent },
  { path: 'list', component: ListConfComponent },
  { path: 'not-found', component: NotFound },
  { path: '', redirectTo: 'app', pathMatch: 'full' },
  { path: '**', redirectTo: 'not-found' },
];
