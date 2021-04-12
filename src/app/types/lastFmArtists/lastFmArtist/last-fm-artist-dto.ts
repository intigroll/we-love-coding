import { LastFmArtistImageDTO } from './lastFmArtistImage/last-fm-image-dto';

export interface LastFmArtistDTO {
  image: LastFmArtistImageDTO[];
  listeners: number;
  mbid: string;
  name: string;
  playcount: number;
  streamable: number;
  url: string;
}
