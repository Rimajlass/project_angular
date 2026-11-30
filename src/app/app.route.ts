import { Routes } from '@angular/router';
import { Home } from './home/home.component';
import { ListConfComponent } from './list-conf/list-conf.component';
import { NotFound } from './not-found/not-found';
import { DetailConfernce } from './detail-confernce/detail-confernce';

export const routes: Routes = [
  { path: 'app', component: Home },
  { path: 'list', component: ListConfComponent },
  { path: 'not-found', component: NotFound },
  { path: 'conference/:id', component: DetailConfernce },
  { path: '', redirectTo: 'app', pathMatch: 'full' },
  { path: '**', redirectTo: 'not-found' },
];
