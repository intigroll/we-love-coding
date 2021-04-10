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
import { LastFmArtistDTO } from '../types/lastFmArtists/lastFmArtist/last-fm-artist-dto';
import { LastFmArtistImageDTO } from '../types/lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-image-dto';
import { LastFmGeoTopArtistsDTO } from '../types/LastFmGeoTopArtists/last-fm-geo-top-artists';
import { LastFmGeoTopArtistDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/last-fm-geo-top-artist-dto';
import { LastFmGeoTopArtistImageDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';
import { Link } from '../types/Link/link';
import { LastFmSearchArtistResults } from '../types/SearchResults/last-fm-search-artist-results';
import { SimilarLastFmArtists } from '../types/SimilarLastFmArtists/similar-last-fm-artists';
import { SimilarLastFmArtist } from '../types/SimilarLastFmArtists/SimilarLastFmArtist/similar-last-fm-artist';
import { Tag } from '../types/Tag/tag';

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
            const artistDetails: LastFmArtistDetails = this.parseLastFmArtistDetailsFromXML(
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
            const artists: LastFmArtistsDTO = this.parseLastFmArtistsDtoFromXML(xhr.response, 10);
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

  parseLastFmArtistsDtoFromXML = (
    xmlDocument: XMLDocument, upperBorder: number,
  ): LastFmArtistsDTO => {
    const artists = xmlDocument.getElementsByTagName('artist');
    const lastFmArtistDTO: LastFmArtistDTO[] = [];
    for (let i = 0; i < upperBorder; i += 1) {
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

  parseLastFmGeoTopArtistsDtoFromXML(xmlDocument: XMLDocument): LastFmGeoTopArtistsDTO {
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

  parseLastFmArtistDetailsFromXML(xmlDocument: XMLDocument): LastFmArtistDetails {
    const tags: Tag[] = [];
    const links: Link[] = [];
    const images: LastFmArtistImageDTO[] = [];
    const similarArtists: SimilarLastFmArtists = this.parseSimilarLastFmArtistsFromXML(xmlDocument);
    const xmlLinks = xmlDocument.getElementsByTagName('links');
    const xmlTags = xmlDocument.getElementsByTagName('tag');
    const xmlImages = xmlDocument.getElementsByTagName('image');
    const artistDetails: LastFmArtistDetails = {
      mbid: '',
      name: '',
      ontour: -1,
      streamable: -1,
      url: '',
      tags: [],
      images: [],
      bio: {
        content: '',
        published: '',
        summary: '',
        links: [],
      },
      similar: {
        artist: [],
      },
      stats: {
        listeners: -1,
        playcount: -1,
      },
    };
    for (let i = 0; i < xmlTags.length; i += 1) {
      tags.push({
        name: xmlTags[i].getElementsByTagName('name')[0].innerHTML,
        url: xmlTags[i].getElementsByTagName('url')[0].innerHTML,
      });
    }
    for (let i = 0; i < xmlLinks.length; i += 1) {
      links.push({
        text: xmlLinks[i].getElementsByTagName('link')[0].getAttribute('href') || '',
        href: xmlLinks[i].getElementsByTagName('link')[0].getAttribute('href') || '',
        rel: xmlLinks[i].getElementsByTagName('link')[0].getAttribute('rel') || '',
      });
    }
    for (let i = 0; i < 6; i += 1) {
      images.push({
        size: xmlImages[i].getAttribute('size') || '',
        path: xmlImages[i].innerHTML,
      });
    }
    artistDetails.mbid = xmlDocument.getElementsByTagName('mbid')[0].innerHTML;
    artistDetails.name = xmlDocument.getElementsByTagName('name')[0].innerHTML;
    artistDetails.ontour = Number(xmlDocument.getElementsByTagName('mbid')[0].innerHTML);
    artistDetails.streamable = Number(xmlDocument.getElementsByTagName('streamable')[0].innerHTML);
    artistDetails.url = xmlDocument.getElementsByTagName('url')[0].innerHTML;
    artistDetails.bio.content = xmlDocument.getElementsByTagName('content')[0].innerHTML;
    artistDetails.bio.published = xmlDocument.getElementsByTagName('published')[0].innerHTML;
    // summary contains an a-tag with href to artist LastFM-Site
    // so I use the lazy way and stores the url param in here
    artistDetails.bio.summary = xmlDocument.getElementsByTagName('url')[0].innerHTML;
    artistDetails.stats.listeners = Number(xmlDocument.getElementsByTagName('listeners')[0].innerHTML);
    artistDetails.stats.playcount = Number(xmlDocument.getElementsByTagName('playcount')[0].innerHTML);
    artistDetails.tags = tags;
    artistDetails.bio.links = links;
    artistDetails.similar = similarArtists;
    artistDetails.images = images;
    return artistDetails;
  }

  parseSimilarLastFmArtistsFromXML(xmlDocument: XMLDocument): SimilarLastFmArtists {
    const similarlastFmArtist: SimilarLastFmArtist[] = [];
    const similarLastFmArtists = xmlDocument.getElementsByTagName('artist');
    for (let i = 0; i < similarLastFmArtists.length; i += 1) {
      const lastSimilarFmArtisImages: LastFmArtistImageDTO[] = [];
      for (let j = 0; j < similarLastFmArtists[i].getElementsByTagName('image').length; j += 1) {
        lastSimilarFmArtisImages.push({
          size: similarLastFmArtists[i].getElementsByTagName('image')[j].getAttribute('size') || '',
          path: similarLastFmArtists[i].getElementsByTagName('image')[j].innerHTML || '',
        });
      }
      similarlastFmArtist.push({
        name: similarLastFmArtists[i].getElementsByTagName('name')[0].innerHTML,
        url: similarLastFmArtists[i].getElementsByTagName('url')[0].innerHTML,
        image: lastSimilarFmArtisImages,
      });
    }

    return ({
      artist: similarlastFmArtist,
    } as SimilarLastFmArtists);
  }
}
