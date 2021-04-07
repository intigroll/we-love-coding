import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import HTTP_HEADER from '../consts/last-fm-api-http-header';
import LastFmApiSettings from '../consts/last-fm-api-settings';

import { LAST_FM_BASE_URL, CORS_PROXY_BASE_URL } from '../consts/last-fm-http-baseurl';
import { getTopArtists } from '../consts/last-fm-urls';

@Injectable()
export default class LastFmHttpService {
  constructor(private httpClient: HttpClient) {
    // nothing to do.
  }

  getToptArtists(): Observable<any> {
    return this.httpClient.get<any>(
      LAST_FM_BASE_URL + getTopArtists(LastFmApiSettings.apikey),
      HTTP_HEADER,
    );
  }
}
