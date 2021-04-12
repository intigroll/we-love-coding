import { LastFmGeoTopArtistImageDTO } from './lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';

export interface LastFmGeoTopArtist {
  image: LastFmGeoTopArtistImageDTO[];
  listeners: number;
  mbid: string;
  name: string;
  streamable: number;
  url: string;
}
