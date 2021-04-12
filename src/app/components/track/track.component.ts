import { Component, Input } from '@angular/core';
import { LastFmTrack } from 'src/app/types/lastFmTopTracks/lastFmTrack/last-fm-track';

@Component({
  selector: 'app-track',
  templateUrl: './track.component.html',
  styleUrls: ['./track.component.css'],
})
export default class TrackComponent {
  @Input() track: LastFmTrack = {
    image: [],
    listeners: -1,
    mbid: '',
    name: '',
    playcount: -1,
    streamable: -1,
    url: '',
  };

  constructor() {
    // nothing to do.
  }

  goTo(url: string) {
    window.open(url);
  }
}
