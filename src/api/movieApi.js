import { jsonFetch } from "./client";

export const movieApi = {
  searchShows: (query) =>
    jsonFetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`),
  searchPeople: (query) =>
    jsonFetch(`https://api.tvmaze.com/search/people?q=${encodeURIComponent(query)}`),
  getShow: (id) => jsonFetch(`https://api.tvmaze.com/shows/${id}`),
  getShowCast: (id) => jsonFetch(`https://api.tvmaze.com/shows/${id}/cast`),
  getPerson: (id) => jsonFetch(`https://api.tvmaze.com/people/${id}`),
  getPersonSearch: (name) =>
    jsonFetch(`https://api.tvmaze.com/search/people?q=${encodeURIComponent(name)}`),
  getPersonCastCredits: (id) =>
    jsonFetch(`https://api.tvmaze.com/people/${id}/castcredits?embed=show`),
  getPersonCrewCredits: (id) =>
    jsonFetch(`https://api.tvmaze.com/people/${id}/crewcredits?embed=show`),
};
