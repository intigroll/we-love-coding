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
} from '../consts/last-fm-urls';
import { LastFmArtistsDTO } from '../types/lastFmArtists/last-fm-artists-dto';
import { LastFmArtistDTO } from '../types/lastFmArtists/lastFmArtist/last-fm-artist-dto';
import { LastFmArtistImageDTO } from '../types/lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-image-dto';
import { LastFmGeoTopArtistsDTO } from '../types/LastFmGeoTopArtists/last-fm-geo-top-artists';
import { LastFmGeoTopArtistDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/last-fm-geo-top-artist-dto';
import { LastFmGeoTopArtistImageDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';
import { LastFmSearchArtistResults } from '../types/SearchResults/last-fm-search-artist-results';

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
            const artists: LastFmGeoTopArtistsDTO = this.parseLastFmGeoTopArtistsDtoFromXML(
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
            const artists: LastFmArtistsDTO = this.parseLastFmArtistsDtoFromXML(xhr.response);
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

  parseLastFmArtistsDtoFromXML = (xmlDocument: XMLDocument): LastFmArtistsDTO => {
    const artists = xmlDocument.getElementsByTagName('artist');
    const lastFmArtistDTO: LastFmArtistDTO[] = [];
    for (let i = 0; i < 10; i += 1) {
      const lastFmArtisImages: LastFmArtistImageDTO[] = [];
      for (let j = 0; j < artists[i].getElementsByTagName('image').length; j += 1) {
        lastFmArtisImages.push({
          size: artists[i].getElementsByTagName('image')[j].getAttribute('size') || '',
          path: artists[i].getElementsByTagName('image')[j].innerHTML || '',
        });
      }
      lastFmArtistDTO.push({
        name: artists[i].getElementsByTagName('name')[0].innerHTML || '',
        playcount: Number(artists[i].getElementsByTagName('playcount')[0].innerHTML) || -1,
        streamable: Number(artists[i].getElementsByTagName('streamable')[0].innerHTML),
        url: artists[i].getElementsByTagName('url')[0].innerHTML || '',
        listeners: Number(artists[i].getElementsByTagName('listeners')[0].innerHTML) || -1,
        mbid: artists[i].getElementsByTagName('mbid')[0].innerHTML || '',
        image: lastFmArtisImages,
      });
    }
    const lastFmArtistsDTO: LastFmArtistsDTO = {
      artist: lastFmArtistDTO,
    };
    return lastFmArtistsDTO;
  }

  parseLastFmGeoTopArtistsDtoFromXML = (xmlDocument: XMLDocument): LastFmGeoTopArtistsDTO => {
    const artists = xmlDocument.getElementsByTagName('artist');
    const lastFmGeoTopArtistDTO: LastFmGeoTopArtistDTO[] = [];
    for (let i = 0; i < 10; i += 1) {
      const lastFmGeoTopArtistImages: LastFmGeoTopArtistImageDTO[] = [];
      for (let j = 0; j < artists[i].getElementsByTagName('image').length; j += 1) {
        lastFmGeoTopArtistImages.push({
          size: artists[i].getElementsByTagName('image')[j].getAttribute('size') || '',
          path: artists[i].getElementsByTagName('image')[j].innerHTML || '',
        });
      }
      lastFmGeoTopArtistDTO.push({
        name: artists[i].getElementsByTagName('name')[0].innerHTML || '',
        streamable: Number(artists[i].getElementsByTagName('streamable')[0].innerHTML),
        url: artists[i].getElementsByTagName('url')[0].innerHTML || '',
        listeners: Number(artists[i].getElementsByTagName('listeners')[0].innerHTML) || -1,
        mbid: artists[i].getElementsByTagName('mbid')[0].innerHTML || '',
        image: lastFmGeoTopArtistImages,
      });
    }
    const lastFmArtistsDTO: LastFmGeoTopArtistsDTO = {
      topartists: lastFmGeoTopArtistDTO,
    };
    return lastFmArtistsDTO;
  }
}
