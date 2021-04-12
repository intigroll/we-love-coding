import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger,
  keyframes,
} from '@angular/animations';

import LastFmHttpService from 'src/app/services/last-fm-http.service';
import { Country } from 'src/app/types/Country/country';
import { LastFmGeoTopArtistsDTO } from 'src/app/types/LastFmGeoTopArtists/last-fm-geo-top-artists';
import { LastFmGeoTopArtist } from 'src/app/types/LastFmGeoTopArtists/lastFmGeoTopArtist/last-fm-geo-top-artist';
import { LastFmGeoTopArtistImageDTO } from 'src/app/types/LastFmGeoTopArtists/lastFmGeoTopArtist/lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';

@Component({
  selector: 'app-musician-list-view',
  templateUrl: './musician-list-view.component.html',
  styleUrls: ['./musician-list-view.component.css'],
  providers: [LastFmHttpService],
  animations: [trigger('listAnimation', [
    transition('* => *', [
      query(':enter', style({ opacity: 0 }), { optional: true }),
      query(':enter', stagger('300ms', [
        animate('1s ease-in', keyframes([
          style({ opacity: 0, transform: 'translateY(-75%)', offset: 0 }),
          style({ opacity: 0.5, transform: 'translateY(35px)', offset: 0.3 }),
          style({ opacity: 1, transform: 'translateY(0)', offset: 1.0 }),
        ]))]), { optional: true }),
      query(':leave', stagger('300ms', [
        animate('1s ease-in', keyframes([
          style({ opacity: 1, transform: 'translateY(0)', offset: 0 }),
          style({ opacity: 0.5, transform: 'translateY(35px)', offset: 0.3 }),
          style({ opacity: 0, transform: 'translateY(-75%)', offset: 1.0 }),
        ]))]), { optional: true }),
    ]),
  ])],
})
export default class MusicianListViewComponent {
  countries: Country[] = [
    {
      isoCode: 'DE',
      isoName: 'germany',
      country: 'Deutschland',
    },
    {
      isoCode: 'ESP',
      isoName: 'spain',
      country: 'Spanien',
    },
    {
      isoCode: 'FR',
      isoName: 'france',
      country: 'Frankreich',
    },
  ];

  selectedCountry: string = this.countries[0].isoName;

  shownCountry: string = `${this.countries[0].country} (${this.countries[0].isoCode})`;

  lastFmGeoTopArtists: LastFmGeoTopArtist[] = [];

  constructor(private lfh: LastFmHttpService) {
    // nothing to do.
  }

  ngOnInit(): void {
    this.fetchArtists();
  }

  fetchArtists(): Subscription {
    return this.lfh.getGeoTopArtistsInXML(this.selectedCountry)
      .subscribe((data: LastFmGeoTopArtistsDTO) => {
        const updatedLastFmGeoTopArtists: LastFmGeoTopArtist[] = [];
        for (const artist of data.topartists) {
          const images: LastFmGeoTopArtistImageDTO[] = [];
          for (const image of artist.image) {
            images.push({
              size: image.size,
              path: image.path,
            });
          }
          updatedLastFmGeoTopArtists.push({
            image: images,
            listeners: artist.listeners,
            mbid: artist.mbid,
            name: artist.name,
            streamable: artist.streamable,
            url: artist.url,
          });
        }
        this.lastFmGeoTopArtists = updatedLastFmGeoTopArtists;
      });
  }

  onSelectionChanged(country: string): void {
    this.selectedCountry = country;
    this.clearlastFmGeoTopArtists();
    setTimeout(() => {
      this.fetchArtists();
    }, 3000);
  }

  clearlastFmGeoTopArtists(): void {
    this.lastFmGeoTopArtists = [];
  }
}
