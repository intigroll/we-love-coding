import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import LastFmHttpService from 'src/app/services/last-fm-http.service';
import { LastFmArtistDetails } from 'src/app/types/LastFmArtistDetails/last-fm-artist-details';
import { LastFmTopAlbums } from 'src/app/types/lastFmTopAlbums/last-fm-top-albums';
import { LastFmAlbum } from 'src/app/types/lastFmTopAlbums/lastFmAlbum/last-fm-album';
import { LastFmTopTracks } from 'src/app/types/lastFmTopTracks/last-fm-artist-top-tracks';
import { LastFmTrack } from 'src/app/types/lastFmTopTracks/lastFmTrack/last-fm-track';

@Component({
  selector: 'app-artist-details',
  templateUrl: './artist-details.component.html',
  styleUrls: ['./artist-details.component.css'],
  providers: [LastFmHttpService],
})
export default class ArtistDetailsComponent implements OnInit, OnDestroy {
  subscription: Subscription = new Subscription();

  artistName: string = '';

  artistDetails: LastFmArtistDetails = {
    mbid: '',
    name: '',
    ontour: -1,
    streamable: -1,
    url: '',
    tags: [],
    bio: {
      content: '',
      published: '',
      summary: '',
      links: [],
    },
    images: [],
    similar: {
      artist: [],
    },
    stats: {
      listeners: -1,
      playcount: -1,
    },
  };

  artistTopTracks: LastFmTopTracks = {
    toptracks: [],
  }

  artistTopAlbums: LastFmTopAlbums = {
    topalbums: [],
  }

  bandlogo = {
    path: '',
  }

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private lfh: LastFmHttpService,
  ) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.subscription = this.activatedRoute.params
      .subscribe((params) => {
        this.artistName = params['artist.name'];
        this.fetchArtistDetails();
        this.fetchArtistTopTracks();
        this.fetchArtistTopAlbums();
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  fetchArtistDetails(): Subscription {
    return this.lfh.getArtistDetailsInXML(this.artistName)
      .subscribe((data: LastFmArtistDetails) => {
        this.artistDetails = data;
        this.bandlogo.path = this.getImagePath('large');
      });
  }

  fetchArtistTopTracks() {
    return this.lfh.getArtistTopTracksInXML(this.artistName)
      .subscribe((data: LastFmTrack[]) => {
        this.artistTopTracks.toptracks = data;
      });
  }

  fetchArtistTopAlbums() {
    return this.lfh.getArtistTopAlbumsInXML(this.artistName)
      .subscribe((data: LastFmAlbum[]) => {
        this.artistTopAlbums.topalbums = data;
      });
  }

  getImagePath(imageSize: string): string {
    const lastFmArtistImage = this.artistDetails.images
      .find((item) => item.size === imageSize);
    if (lastFmArtistImage) {
      const { path } = lastFmArtistImage;
      return path;
    }
    return '';
  }

  goTo(artistUrl: string): void {
    window.open(artistUrl);
  }

  navigate(artistName: string): void {
    this.router.navigate(['/details', artistName]);
  }
}
