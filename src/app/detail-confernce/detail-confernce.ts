import { Component } from '@angular/core';
import { Conference } from '../models/conference.model';
import { ConferenceService } from '../services/conference-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-detail-confernce',
  styleUrl: './detail-confernce.css',
  templateUrl: './detail-confernce.html',
})
export class DetailConfernce {
  conference?: Conference;
  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.currentRoute.snapshot.paramMap.get('id'));

    this.conference = this.conferenceService.list.find((conference) => conference.id === id);

    console.log(this.conference);
  }
}
