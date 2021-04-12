import { LastFmArtistDTO } from '../lastFmArtists/lastFmArtist/last-fm-artist-dto';

export interface LastFmSearchArtistResults {
  results: {
    artistmatches : {
      artist: LastFmArtistDTO[];
    }
  }
}
