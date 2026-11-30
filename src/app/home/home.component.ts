import { Component } from '@angular/core';
import { UserProfile } from '../user-profile/user-profile';
import { FriendsList } from '../friends-list/friends-list';
import { Notifications } from '../notifications/notifications';
import { ListConfComponent } from '../list-conf/list-conf.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [UserProfile, FriendsList, Notifications, ListConfComponent],
  template: `
    <main>
      <app-user-profile id="profil"></app-user-profile>
      <app-friends-list id="amis"></app-friends-list>
      <app-notifications id="notifications"></app-notifications>
      <app-list-conf id="conferences"></app-list-conf>
    </main>
  `,
  styles: [`
    main {
      flex: 1;
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 2rem 1.25rem 3rem;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }

    main > * { scroll-margin-top: 5rem; }

    @media (max-width: 575px) {
      main { padding: 1.25rem .85rem 2rem; }
    }
  `],
})
export class HomeComponent {}
