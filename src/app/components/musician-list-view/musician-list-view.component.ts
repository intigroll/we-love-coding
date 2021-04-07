import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import LastFmHttpService from 'src/app/services/last-fm-http.service';

@Component({
  selector: 'app-musician-list-view',
  templateUrl: './musician-list-view.component.html',
  styleUrls: ['./musician-list-view.component.css'],
  providers: [LastFmHttpService],
})
export default class MusicianListViewComponent {
  constructor(private lfh: LastFmHttpService) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.fetchArtists();
  }

  fetchArtists(): any {
    return this.lfh.getToptArtists().subscribe((data: {}) => {
      console.log(data);
    });
  }
}
