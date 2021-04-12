import { Component, Input } from '@angular/core';
import { LastFmAlbum } from 'src/app/types/lastFmTopAlbums/lastFmAlbum/last-fm-album';

@Component({
  selector: 'app-album',
  templateUrl: './album.component.html',
  styleUrls: ['./album.component.css'],
})
export default class AlbumComponent {
  @Input() album: LastFmAlbum = {
    image: [],
    mbid: '',
    name: '',
    playcount: -1,
    url: '',
  }

  constructor() {
    // nothing to do.
  }

  goTo(url: string) {
    window.open(url);
  }
}
