/* eslint-disable import/prefer-default-export */
export const getTopArtists = (apikey: string): string => `?method=chart.gettopartists&api_key=${apikey}&format=json`;
