import { useQuery } from "@tanstack/react-query";
import { movieApi } from "../../api/movieApi";
import { animeApi } from "../../api/animeApi";

export const movieQueryKeys = {
  show: (id) => ["movie", "show", id],
  cast: (id) => ["movie", "cast", id],
  search: (query) => ["movie", "search", query],
  peopleSearch: (query) => ["movie", "people-search", query],
  person: (id) => ["movie", "person", id],
  combinedSearch: (query, type) => ["search", type, query],
};

export const useShowQuery = (id) =>
  useQuery({
    queryKey: movieQueryKeys.show(id),
    queryFn: () => movieApi.getShow(id),
    enabled: !!id,
  });

export const useShowCastQuery = (id) =>
  useQuery({
    queryKey: movieQueryKeys.cast(id),
    queryFn: () => movieApi.getShowCast(id),
    enabled: !!id,
  });

export const usePersonCreditsQuery = (id) =>
  useQuery({
    queryKey: movieQueryKeys.person(id),
    queryFn: async () => {
      const [person, search, cast, crew] = await Promise.all([
        movieApi.getPerson(id),
        movieApi.getPersonSearch(id),
        movieApi.getPersonCastCredits(id),
        movieApi.getPersonCrewCredits(id),
      ]);

      return { person, search, cast, crew };
    },
    enabled: !!id,
  });

export const useCombinedSearchQuery = (query, type = "All") =>
  useQuery({
    queryKey: movieQueryKeys.combinedSearch(query, type),
    queryFn: async () => {
      if (type === "Content") {
        return { movies: await movieApi.searchShows(query), actors: [], animes: [] };
      }

      if (type === "Actors") {
        return { movies: [], actors: await movieApi.searchPeople(query), animes: [] };
      }

      if (type === "Anime") {
        const anime = await animeApi.searchAnime(query);
        return { movies: [], actors: [], animes: anime?.data || [] };
      }

      const [movies, actors, anime] = await Promise.all([
        movieApi.searchShows(query),
        movieApi.searchPeople(query),
        animeApi.searchAnime(query),
      ]);

      return { movies, actors, animes: anime?.data || [] };
    },
    enabled: !!query,
  });
