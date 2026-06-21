import { useQuery } from "@tanstack/react-query";
import { animeApi } from "../../api/animeApi";

export const animeQueryKeys = {
  anime: (id) => ["anime", "detail", id],
  characters: (id) => ["anime", "characters", id],
  top: ["anime", "top"],
};

export const useAnimeQuery = (id) =>
  useQuery({
    queryKey: animeQueryKeys.anime(id),
    queryFn: () => animeApi.getAnime(id),
    enabled: !!id,
  });

export const useAnimeCharactersQuery = (id) =>
  useQuery({
    queryKey: animeQueryKeys.characters(id),
    queryFn: () => animeApi.getAnimeCharacters(id),
    enabled: !!id,
  });

export const useTopAnimeQuery = () =>
  useQuery({
    queryKey: animeQueryKeys.top,
    queryFn: animeApi.getTopAnime,
  });
