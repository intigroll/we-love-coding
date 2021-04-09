import { Component, Input, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import LastFmHttpService from 'src/app/services/last-fm-http.service';
import { LastFmArtist } from 'src/app/types/lastFmArtists/lastFmArtist/last-fm-artist';
import { LastFmGeoTopArtist } from 'src/app/types/LastFmGeoTopArtists/lastFmGeoTopArtist/last-fm-geo-top-artist';

@Component({
  selector: 'app-musician-list-item',
  templateUrl: './musician-list-item.component.html',
  styleUrls: ['./musician-list-item.component.css'],
})
export default class MusicianListItemComponent {
  @Input() artist: LastFmGeoTopArtist= {
    image: [],
    listeners: 0,
    mbid: '',
    name: '',
    streamable: 0,
    url: '',
  };

  bandlogo = {
    cols: 2,
    rows: 2,
  };

  bandname = {
    cols: 10,
    rows: 1,
  }

  info = {
    cols: 10,
    rows: 1,
  }

  constructor(private lfh: LastFmHttpService) {
    // nothing to do.
  }

  goTo(url: string): void {
    window.open(url);
  }
}
