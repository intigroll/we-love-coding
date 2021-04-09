export const getTopArtists = (apikey: string): string => `?method=chart.gettopartists&api_key=${apikey}&format=json`;
export const getTopArtistsInXML = (apikey: string): string => `?method=chart.gettopartists&api_key=${apikey}`;
export const getArtistTags = (apikey: string, artist: string, user: string): string => `?method=artist.getTags&artist=${artist}&user=${user}&api_key=${apikey}&format=json`;
export const getFastlyFreeletImageByUrl = (url: string): string => `${url}`;
export const getTopArtistsByCountry = (apikey: string, country: string) => `?method=geo.gettopartists&country=${country}&api_key=${apikey}&format=json`;
export const getTopArtistsByCountryInXML = (apikey: string, country: string) => `?method=geo.gettopartists&country=${country}&api_key=${apikey}`;
export const getSearchResultsForGivenArtist = (apikey: string, artistToLookFor: string) => `?method=artist.search&artist=${artistToLookFor}&api_key=${apikey}&format=json`;
export const getSearchResultsForGivenArtistInXML = (apikey: string, artistToLookFor: string) => `?method=artist.search&artist=${artistToLookFor}&api_key=${apikey}`;
