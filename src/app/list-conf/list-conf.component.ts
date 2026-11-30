import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference.model';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-conf.component.html',
  styleUrl: './list-conf.component.css',
})
export class ListConfComponent implements OnInit {
  searchText = '';
  conferences: Conference[] = [];

  constructor(private readonly confService: ConferenceService) {}

  ngOnInit(): void {
    this.conferences = this.confService.list;
  }

  get filteredConferences(): Conference[] {
    const text = this.searchText.toLowerCase().trim();
    return this.conferences.filter((c) => c.title.toLowerCase().includes(text));
  }

  register(conf: Conference): void {
    this.confService.participate(conf);
  }

  buttonClass(conf: Conference): string {
    const left = conf.maxParticipants - conf.nbParticipants;
    if (left <= 0) return 'btn btn-danger btn-sm';
    if (left < 10) return 'btn btn-warning btn-sm';
    return 'btn btn-success btn-sm';
  }
}
