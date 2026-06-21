import React, { useEffect, useMemo, useRef, useState } from "react";
import { IoIosHeart } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { addFav, deleteFav } from "../redux/featureSlice";
import SearchHero from "../components/SearchHero";
import AuthPopup from "../components/AuthPopup";
import { useCombinedSearchQuery } from "../features/movies/queries";

const fallbackPoster =
  "https://yt3.googleusercontent.com/Z1scaDhrH194d4AygOpJhFzM-ViGyvGLXfB5hGsNNlBRerrx98x9Knszx9-VWizx5lMZPlECOrE=s120-c-k-c0x00ffffff-no-rj";

const Search = () => {
  const [search, setSearch] = useState("");
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const { username, keyword } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const searchType = searchParams.get("type") || "All";
  const movieRef = useRef(null);
  const actorRef = useRef(null);
  const animeRef = useRef(null);

  const userInfo = useSelector((state) => state.note.users);
  const currentUser = useSelector((state) => state.note.currentUser);
  const activeUsername = currentUser?.username || username || "guest";
  const loggedInUser = userInfo.find((user) => user.username === activeUsername);
  const favorites = loggedInUser?.favorites || [];
  const activeSearch = (keyword || search).trim();

  useEffect(() => {
    if (keyword) setSearch(keyword);
  }, [keyword]);

  useEffect(() => {
    if (!currentUser && !username) {
      const timer = window.setTimeout(() => setShowAuthPopup(true), 3000);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [currentUser, username]);

  const { data, isLoading, error } = useCombinedSearchQuery(activeSearch, searchType);
  const movies = data?.movies || [];
  const actors = data?.actors || [];
  const animes = data?.animes || [];
  const hasResults = movies.length > 0 || actors.length > 0 || animes.length > 0;

  const openMovieDetails = (movieId) => {
    if (!currentUser) return setShowAuthPopup(true);
    navigate(`/details/${activeUsername}/${movieId}`);
  };

  const openActorDetails = (actorId) => {
    if (!currentUser) return setShowAuthPopup(true);
    navigate(`/actor/${activeUsername}/${actorId}`);
  };

  const openAnimeDetails = (animeId) => {
    if (!currentUser) return setShowAuthPopup(true);
    navigate(`/anime/${activeUsername}/${animeId}`);
  };

  const setFavorite = async (favoriteId) => {
    if (!currentUser) return setShowAuthPopup(true);

    if (favorites.some((item) => item.id === favoriteId)) {
      dispatch(deleteFav({ username: activeUsername, favId: favoriteId }));
      toast.info("Removed from favorites", { autoClose: 1000 });
      return;
    }

    try {
      const favoriteResponse = await fetch(`https://api.tvmaze.com/shows/${favoriteId}`);
      const favoriteData = await favoriteResponse.json();
      dispatch(
        addFav({
          username: activeUsername,
          favorite: {
            id: favoriteData.id,
            name: favoriteData.name,
            img: favoriteData.image?.medium,
            type: favoriteData.type,
            genres: favoriteData.genres.join(", "),
            rating: favoriteData.rating?.average || "N/A",
            year: favoriteData.premiered,
          },
        }),
      );
      toast.success("Added to favorites!", { autoClose: 1000 });
    } catch {
      toast.error("Failed to add to favorites");
    }
  };

  const showHeroHome = !activeSearch && !hasResults && !error;

  return (
    <div className="relative w-full overflow-hidden bg-black text-white">
      <ToastContainer position="top-right" />
      <AuthPopup
        isOpen={showAuthPopup}
        dismissible={!!currentUser || !!username}
        title="Login to keep watching"
        subtitle="Sign in to search, save favorites, and open movie, anime, or actor details."
        onClose={() => setShowAuthPopup(false)}
        onSuccess={(user) => {
          setShowAuthPopup(false);
          navigate(keyword ? `/search/${user.username}/${keyword}` : `/search/${user.username}`);
        }}
      />

      {showHeroHome && <SearchHero onOpenDetails={openMovieDetails} />}

      {isLoading && (
        <div className="px-4 py-10 text-center text-gray-400">Loading results...</div>
      )}

      {movies.length > 0 && (
        <section ref={movieRef} className="mx-auto mt-5 w-full max-w-7xl px-4 sm:px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-red-700" />
            <p className="rounded-xl border border-red-700 bg-black px-4 py-1 text-lg font-bold sm:text-2xl">
              Movies
            </p>
            <div className="h-px flex-1 bg-red-700" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {movies.map((movie) => (
              <div key={movie.show?.id} className="flex flex-col overflow-hidden">
                <div className="h-60 cursor-pointer sm:h-72 lg:h-80">
                  <img
                    onClick={() => openMovieDetails(movie.show?.id)}
                    className="h-full w-full rounded-xl object-cover"
                    src={movie.show?.image?.medium || fallbackPoster}
                    alt={movie.show?.name || "Movie"}
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  <p className="font-semibold">{movie.show?.name}</p>
                  <div className="flex items-center justify-between gap-3 text-sm text-gray-400">
                    <p>{movie.show?.premiered ? new Date(movie.show.premiered).getFullYear() : "N/A"}</p>
                    <div className="flex items-center gap-3">
                      <p>{movie.show?.rating?.average || "N/A"} star</p>
                      <button
                        type="button"
                        className={favorites.some((item) => item.id === movie.show?.id) ? "text-xl text-red-500" : "text-2xl"}
                        onClick={(event) => {
                          event.stopPropagation();
                          setFavorite(movie.show?.id);
                        }}
                      >
                        {favorites.some((item) => item.id === movie.show?.id) ? <IoIosHeart /> : "♡"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {animes.length > 0 && (
        <section ref={animeRef} className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-red-700" />
            <p className="rounded-xl border border-red-700 bg-black px-4 py-1 text-lg font-bold sm:text-2xl">
              Anime
            </p>
            <div className="h-px flex-1 bg-red-700" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {animes.map((anime) => (
              <div key={anime.mal_id} onClick={() => openAnimeDetails(anime.mal_id)} className="flex cursor-pointer flex-col overflow-hidden">
                <div className="h-60 sm:h-72 lg:h-80">
                  <img className="h-full w-full rounded-xl object-cover" src={anime.images?.jpg?.image_url || fallbackPoster} alt={anime.title || "Anime"} loading="lazy" />
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  <p className="font-semibold">{anime.title}</p>
                  <div className="flex items-center justify-between gap-3 text-sm text-gray-400">
                    <p>{anime.aired?.from ? new Date(anime.aired.from).getFullYear() : "N/A"}</p>
                    <div className="flex items-center gap-3">
                      <p>{anime.score || "N/A"} star</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {actors.length > 0 && (
        <section ref={actorRef} className="mx-auto mt-16 w-full max-w-7xl px-4 pb-10 sm:px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-red-700" />
            <p className="rounded-xl border border-red-700 bg-black px-4 py-1 text-lg font-bold sm:text-2xl">
              Actors
            </p>
            <div className="h-px flex-1 bg-red-700" />
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {actors.map((actor) => (
              <div key={actor.person?.id} onClick={() => openActorDetails(actor.person?.id)} className="flex cursor-pointer gap-4 rounded-2xl border border-red-700/50 bg-white/[0.03] p-3">
                <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-28">
                  <img className="h-full w-full object-cover object-top" src={actor.person?.image?.medium || fallbackPoster} alt={actor.person?.name || "Actor"} loading="lazy" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-xl font-bold sm:text-2xl">{actor.person?.name}</p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-400 sm:text-base">
                    <p>{actor.person?.gender || "N/A"}</p>
                    <p>{actor.person?.birthday || "N/A"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Search;
