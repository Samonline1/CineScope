import { jsonFetch } from "./client";

const apiBaseUrl = (import.meta.env.VITE_TVMAZE_API_BASE_URL || "https://api.tvmaze.com").replace(/\/+$/, "");
const apiUrl = (path) => `${apiBaseUrl}${path}`;

export const movieApi = {
  searchShows: (query) =>
    jsonFetch(apiUrl(`/search/shows?q=${encodeURIComponent(query)}`)),
  searchPeople: (query) =>
    jsonFetch(apiUrl(`/search/people?q=${encodeURIComponent(query)}`)),
  getShow: (id) => jsonFetch(apiUrl(`/shows/${id}`)),
  getShowCast: (id) => jsonFetch(apiUrl(`/shows/${id}/cast`)),
  getShowEpisodes: (id) => jsonFetch(apiUrl(`/shows/${id}/episodes?specials=1`)),
  getPerson: (id) => jsonFetch(apiUrl(`/people/${id}`)),
  getPersonSearch: (name) =>
    jsonFetch(apiUrl(`/search/people?q=${encodeURIComponent(name)}`)),
  getPersonCastCredits: (id) =>
    jsonFetch(apiUrl(`/people/${id}/castcredits?embed=show`)),
  getPersonCrewCredits: (id) =>
    jsonFetch(apiUrl(`/people/${id}/crewcredits?embed=show`)),
};
