import { LastFmArtistImageDTO } from '../lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-image-dto';
import { Link } from '../Link/link';
import { SimilarLastFmArtists } from '../SimilarLastFmArtists/similar-last-fm-artists';
import { Tag } from '../Tag/tag';

export interface LastFmArtistDetails {
  mbid: string;
  name: string;
  ontour: number;
  streamable: number;
  url: string;
  tags: Tag[];
  bio: {
    content: string;
    published: string;
    summary: string;
    links: Link[];
  },
  similar: SimilarLastFmArtists;
  stats: {
    listeners: number;
    playcount: number;
  },
  images: LastFmArtistImageDTO[],
}
