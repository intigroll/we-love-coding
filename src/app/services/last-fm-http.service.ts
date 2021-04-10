import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { from, Observable } from 'rxjs';

import HTTP_HEADER from '../consts/last-fm-api-http-header';
import LastFmApiSettings from '../consts/last-fm-api-settings';
import { LAST_FM_BASE_URL } from '../consts/last-fm-http-baseurl';
import {
  getTopArtists,
  getArtistTags,
  getFastlyFreeletImageByUrl,
  getTopArtistsInXML,
  getTopArtistsByCountry,
  getTopArtistsByCountryInXML,
  getSearchResultsForGivenArtist,
  getArtistDetails,
  getArtistDetailsInXML,
} from '../consts/last-fm-urls';
import { LastFmArtistDetails } from '../types/LastFmArtistDetails/last-fm-artist-details';
import { LastFmArtistsDTO } from '../types/lastFmArtists/last-fm-artists-dto';
import { LastFmGeoTopArtistsDTO } from '../types/LastFmGeoTopArtists/last-fm-geo-top-artists';
import { LastFmSearchArtistResults } from '../types/SearchResults/last-fm-search-artist-results';
import { parseLastFmArtistDetailsFromXML, parseLastFmArtistsDtoFromXML, parseLastFmGeoTopArtistsDtoFromXML } from '../utility/xml-parsing';

@Injectable()
export default class LastFmHttpService {
  constructor(private httpClient: HttpClient) {
    // nothing to do.
  }

  getToptArtists(): Observable<LastFmArtistsDTO> {
    HTTP_HEADER.params = {
      page: 1,
      limit: 10,
    };
    return this.httpClient.get<LastFmArtistsDTO>(
      LAST_FM_BASE_URL + getTopArtists(LastFmApiSettings.apikey),
      HTTP_HEADER,
    );
  }

  getTopArtistsByCountry(): Observable<LastFmGeoTopArtistsDTO> {
    HTTP_HEADER.params = {
      page: 1,
      limit: 10,
    };
    return this.httpClient.get<LastFmGeoTopArtistsDTO>(
      LAST_FM_BASE_URL + getTopArtistsByCountry(LastFmApiSettings.apikey, 'germany'),
      HTTP_HEADER,
    );
  }

  getSearchResult(artistToLookFor: string): Observable<LastFmSearchArtistResults> {
    HTTP_HEADER.params = {
      page: 1,
      limit: 10,
    };
    return this.httpClient.get<LastFmSearchArtistResults>(
      LAST_FM_BASE_URL + getSearchResultsForGivenArtist(LastFmApiSettings.apikey, artistToLookFor),
      HTTP_HEADER,
    );
  }

  getArtistDetails(artistName: string): Observable<any> {
    return this.httpClient.get<any>(
      LAST_FM_BASE_URL + getArtistDetails(LastFmApiSettings.apikey, artistName),
      HTTP_HEADER,
    );
  }

  getArtistDetailsInXML(artistName: string): Observable<LastFmArtistDetails> {
    return from(
      new Promise<LastFmArtistDetails>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', LAST_FM_BASE_URL + getArtistDetailsInXML(LastFmApiSettings.apikey, artistName));
        xhr.responseType = 'document';
        xhr.send();
        xhr.onload = () => {
          if (xhr.status === 200) {
            const artistDetails: LastFmArtistDetails = parseLastFmArtistDetailsFromXML(
              xhr.response,
            );
            resolve(artistDetails);
          } else {
            reject(xhr.statusText);
          }
        };
      }),
    );
  }

  getGeoTopArtistsInXML(country: string): Observable<LastFmGeoTopArtistsDTO> {
    return from(
      new Promise<LastFmGeoTopArtistsDTO>((resolve, reject) => {
        HTTP_HEADER.params = {
          page: 1,
          limit: 10,
        };
        const xhr = new XMLHttpRequest();
        xhr.open('GET', LAST_FM_BASE_URL + getTopArtistsByCountryInXML(LastFmApiSettings.apikey, country));
        xhr.setRequestHeader('limt', '10');
        xhr.setRequestHeader('page', '1');
        xhr.responseType = 'document';
        xhr.send();
        xhr.onload = () => {
          if (xhr.status === 200) {
            const artists: LastFmGeoTopArtistsDTO = parseLastFmGeoTopArtistsDtoFromXML(
              xhr.response,
            );
            resolve(artists);
          } else {
            reject(xhr.statusText);
          }
        };
      }),
    );
  }

  getTopArtistsInXML(): Observable<LastFmArtistsDTO> {
    return from(
      new Promise<LastFmArtistsDTO>((resolve, reject) => {
        HTTP_HEADER.params = {
          page: 1,
          limit: 10,
        };
        const xhr = new XMLHttpRequest();
        xhr.open('GET', LAST_FM_BASE_URL + getTopArtistsInXML(LastFmApiSettings.apikey));
        xhr.setRequestHeader('limt', '10');
        xhr.setRequestHeader('page', '1');
        xhr.responseType = 'document';
        xhr.send();
        xhr.onload = () => {
          if (xhr.status === 200) {
            const artists: LastFmArtistsDTO = parseLastFmArtistsDtoFromXML(xhr.response, 10);
            resolve(artists);
          } else {
            reject(xhr.statusText);
          }
        };
      }),
    );
  }

  getArtistTags(artist: string): Observable<any> {
    return this.httpClient.get<any>(
      LAST_FM_BASE_URL + getArtistTags(
        LastFmApiSettings.apikey, artist, LastFmApiSettings.registeredTo,
      ),
      HTTP_HEADER,
    );
  }

  getFastlyFreeletImageByUrl(url: string): Observable<any> {
    return this.httpClient.get<any>(
      getFastlyFreeletImageByUrl(url),
      HTTP_HEADER,
    );
  }
}
