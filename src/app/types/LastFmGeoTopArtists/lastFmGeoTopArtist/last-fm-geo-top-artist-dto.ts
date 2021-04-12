import { LastFmGeoTopArtistImageDTO } from './lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';

export interface LastFmGeoTopArtistDTO {
  image: LastFmGeoTopArtistImageDTO[];
  listeners: number;
  mbid: string;
  name: string;
  streamable: number;
  url: string;
}
