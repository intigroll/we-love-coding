import { LastFmArtistImageDTO } from '../../lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-image-dto';

export interface SimilarLastFmArtist {
  name: string,
  url: string;
  image: LastFmArtistImageDTO[];
}
