import { LastFmArtistDetails } from '../types/LastFmArtistDetails/last-fm-artist-details';
import { LastFmArtistsDTO } from '../types/lastFmArtists/last-fm-artists-dto';
import { LastFmArtistDTO } from '../types/lastFmArtists/lastFmArtist/last-fm-artist-dto';
import { LastFmArtistImage } from '../types/lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-artist-image';
import { LastFmArtistImageDTO } from '../types/lastFmArtists/lastFmArtist/lastFmArtistImage/last-fm-image-dto';
import { LastFmGeoTopArtistsDTO } from '../types/LastFmGeoTopArtists/last-fm-geo-top-artists';
import { LastFmGeoTopArtistDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/last-fm-geo-top-artist-dto';
import { LastFmGeoTopArtistImageDTO } from '../types/LastFmGeoTopArtists/lastFmGeoTopArtist/lastFmGeoTopArtistImage/last-fm-geo-top-artist-image-dto';
import { LastFmAlbum } from '../types/lastFmTopAlbums/lastFmAlbum/last-fm-album';
import { LastFmTrack } from '../types/lastFmTopTracks/lastFmTrack/last-fm-track';
import { Link } from '../types/Link/link';
import { SimilarLastFmArtists } from '../types/SimilarLastFmArtists/similar-last-fm-artists';
import { SimilarLastFmArtist } from '../types/SimilarLastFmArtists/SimilarLastFmArtist/similar-last-fm-artist';
import { Tag } from '../types/Tag/tag';

export const parseSimilarLastFmArtistsFromXML = (
  xmlDocument: XMLDocument,
): SimilarLastFmArtists => {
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
};

export const parseLastFmArtistDetailsFromXML = (xmlDocument: XMLDocument): LastFmArtistDetails => {
  const tags: Tag[] = [];
  const links: Link[] = [];
  const images: LastFmArtistImageDTO[] = [];
  const similarArtists: SimilarLastFmArtists = parseSimilarLastFmArtistsFromXML(xmlDocument);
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
};

export const parseLastFmGeoTopArtistsDtoFromXML = (
  xmlDocument: XMLDocument,
): LastFmGeoTopArtistsDTO => {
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
};

export const parseLastFmArtistsDtoFromXML = (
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
};

export const parseLastFmTopTracksFromXML = (
  xml: XMLDocument,
  upperBorder: number,
): LastFmTrack[] => {
  const toptracks = xml.getElementsByTagName('toptracks')[0].getElementsByTagName('track');
  const lastFmTopTracks: LastFmTrack[] = [];
  for (let i = 0; i < upperBorder; i += 1) {
    const lastFmTrackImages: LastFmArtistImage[] = [];
    const images = toptracks[0].getElementsByTagName('image');
    for (let j = 0; j < images.length; j += 1) {
      lastFmTrackImages.push({
        size: images[j].getAttribute('size') || '',
        path: images[j].innerHTML || '',
      });
    }
    lastFmTopTracks.push({
      image: lastFmTrackImages,
      listeners: Number(toptracks[i].getElementsByTagName('listeners')[0].innerHTML) || -1,
      mbid: toptracks[i].getElementsByTagName('mbid')[0].innerHTML || '',
      name: toptracks[i].getElementsByTagName('name')[0].innerHTML || '',
      playcount: Number(toptracks[i].getElementsByTagName('playcount')[0].innerHTML) || -1,
      streamable: Number(toptracks[i].getElementsByTagName('streamable')[0].innerHTML),
      url: toptracks[i].getElementsByTagName('url')[0].innerHTML || '',
    });
  }

  return lastFmTopTracks;
};

export const parseLastFmTopAlbumsFromXML = (
  xml: XMLDocument,
  upperBorder: number,
): LastFmAlbum[] => {
  const topalbums = xml.getElementsByTagName('topalbums')[0].getElementsByTagName('album');
  const lastFmTopAlbums: LastFmAlbum[] = [];
  for (let i = 0; i < upperBorder; i += 1) {
    const lastFmAlbumImages: LastFmArtistImage[] = [];
    const images = topalbums[0].getElementsByTagName('image');
    for (let j = 0; j < images.length; j += 1) {
      lastFmAlbumImages.push({
        size: images[j].getAttribute('size') || '',
        path: images[j].innerHTML || '',
      });
    }
    lastFmTopAlbums.push({
      image: lastFmAlbumImages,
      mbid: topalbums[i].getElementsByTagName('mbid')[0].innerHTML || '',
      name: topalbums[i].getElementsByTagName('name')[0].innerHTML || '',
      playcount: Number(topalbums[i].getElementsByTagName('playcount')[0].innerHTML) || -1,
      url: topalbums[i].getElementsByTagName('url')[0].innerHTML || '',
    });
  }

  return lastFmTopAlbums;
};
