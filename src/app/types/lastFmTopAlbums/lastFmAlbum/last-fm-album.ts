import { LastFmArtistImage } from '../../lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-artist-image';

export interface LastFmAlbum {
  image: LastFmArtistImage[];
  mbid: string;
  name: string;
  playcount: number;
  url: string;
}
