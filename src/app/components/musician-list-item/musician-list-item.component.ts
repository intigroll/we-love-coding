import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import LastFmHttpService from 'src/app/services/last-fm-http.service';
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

  constructor(
    private lfh: LastFmHttpService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
    // nothing to do.
  }

  goTo(url: string): void {
    window.open(url);
  }

  openDetails(artistName: string): void {
    this.router.navigate(['/details', artistName]);
  }
}
