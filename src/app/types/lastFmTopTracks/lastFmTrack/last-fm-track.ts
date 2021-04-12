import { LastFmArtistImage } from '../../lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-artist-image';

export interface LastFmTrack {
  image: LastFmArtistImage[]
  listeners: number;
  mbid: string;
  name: string;
  playcount: number;
  streamable: number;
  url: string;
}
