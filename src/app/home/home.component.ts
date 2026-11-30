import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference.model';
import { ConferenceService } from '../services/conference-service';
import { FriendsList } from '../friends-list/friends-list';
import { Notifications } from '../notifications/notifications';
import { UserProfile } from '../user-profile/user-profile';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, UserProfile, FriendsList, Notifications],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  list: Conference[] = [];
  searchTitle = '';
  title = 'home';

  constructor(private readonly confService: ConferenceService) {}

  ngOnInit(): void {
    this.list = this.confService.list;
  }

  get filteredConferences(): Conference[] {
    return this.list.filter((conf) => this.matchesSearch(conf.title));
  }

  participate(conf: Conference): void {
    this.confService.participate(conf);
  }

  matchesSearch(title: string): boolean {
    const search = this.searchTitle.trim().toLowerCase();
    return !search || title.toLowerCase().includes(search);
  }
}
