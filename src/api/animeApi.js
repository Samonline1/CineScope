import { jsonFetch } from "./client";

export const animeApi = {
  searchAnime: (query) =>
    jsonFetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}`),
  getAnime: (id) => jsonFetch(`https://api.jikan.moe/v4/anime/${id}`),
  getAnimeCharacters: (id) =>
    jsonFetch(`https://api.jikan.moe/v4/anime/${id}/characters`),
  getTopAnime: () => jsonFetch("https://api.jikan.moe/v4/top/anime"),
};
