import { useQuery } from "@tanstack/react-query";
import { movieApi } from "../../api/movieApi";

export const movieQueryKeys = {
  show: (id) => ["movie", "show", id],
  cast: (id) => ["movie", "cast", id],
  episodes: (id) => ["movie", "episodes", id],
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

export const useShowEpisodesQuery = (id) =>
  useQuery({
    queryKey: movieQueryKeys.episodes(id),
    queryFn: () => movieApi.getShowEpisodes(id),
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
    queryKey: movieQueryKeys.combinedSearch(query.trim().toLowerCase(), type),
    queryFn: async () => {
      const safely = async (request, fallback, label) => {
        try {
          return { value: await request(), error: null };
        } catch (error) {
          console.warn(`${label} search failed`, error);
          return { value: fallback, error };
        }
      };

      if (type === "Content") {
        const result = await safely(() => movieApi.searchShows(query), [], "TVmaze shows");
        return { movies: result.value, actors: [], errors: [result.error].filter(Boolean) };
      }

      if (type === "Actors") {
        const result = await safely(() => movieApi.searchPeople(query), [], "TVmaze people");
        return { movies: [], actors: result.value, errors: [result.error].filter(Boolean) };
      }

      const [movies, actors] = await Promise.all([
        safely(() => movieApi.searchShows(query), [], "TVmaze shows"),
        safely(() => movieApi.searchPeople(query), [], "TVmaze people"),
      ]);

      return {
        movies: movies.value,
        actors: actors.value,
        errors: [movies.error, actors.error].filter(Boolean),
      };
    },
    enabled: !!query.trim(),
  });

export const useCachedCombinedSearchQuery = (query) =>
  useQuery({
    queryKey: movieQueryKeys.combinedSearch(query.trim().toLowerCase(), "All"),
    queryFn: async () => ({ movies: [], actors: [] }),
    enabled: false,
  });
