import { Component } from '@angular/core';

@Component({
  selector: 'app-friends-list',
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css',
  standalone: true
})
export class FriendsList {
  friends = ['Sami', 'Sarra', 'Amine'];
  //Hedhi tw naamelha baed fel ajout tae les amis khtr why not
  // newFriend = '';

  /*addFriend(): void {
    if (this.newFriend.trim()) {
      this.friends.push(this.newFriend.trim());
      this.newFriend = '';
    }
  }*/
}
