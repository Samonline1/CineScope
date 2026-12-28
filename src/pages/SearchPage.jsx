import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaStar, FaRegImage } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { addFav, deleteFav } from "../redux/featureSlice";
import SearchHero from "../components/home/FeaturedHero";
import AuthPopup from "../components/shared/AuthDialog";
import { movieApi } from "../api/movieApi";
import { useCachedCombinedSearchQuery, useCombinedSearchQuery } from "../features/movies/queries";
import ErrorState from "../components/shared/ErrorState";

const PosterCard = ({ image, title, year, metadata, rating, onOpen, onFavorite, isFavorite }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <article className="group relative w-[calc((100vw-3.25rem)/2.2)] shrink-0 snap-start sm:w-[calc((100vw-5rem)/3.2)] lg:w-[calc((100vw-8rem)/4.5)] xl:w-[calc((80rem-5rem)/4.5)]">
    <button type="button" onClick={onOpen} className="block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black" aria-label={`Open ${title}`}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04] shadow-lg shadow-black/20 transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-red-400/70 group-hover:shadow-[0_20px_45px_-18px_rgba(220,38,38,0.35)] group-focus-within:-translate-y-1.5 group-focus-within:border-red-400/70">
        {(!image || failed || !loaded) && <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#252525] via-[#171717] to-[#101010] text-gray-500"><FaRegImage className="text-3xl" /><span className="text-[10px] uppercase tracking-[0.16em]">Image unavailable</span></div>}
        {image && !failed && <img className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.06] ${loaded ? "opacity-100" : "opacity-0"}`} src={image} alt={title} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
        {rating && <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/75 px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition duration-300 group-hover:border-white/20 group-hover:bg-black/85"><FaStar className="text-amber-300" />{rating}</span>}
      </div>
      <h3 className="mt-3 truncate font-semibold text-gray-100 transition-colors duration-200 group-hover:text-white">{title}</h3>
      <p className="mt-1 truncate text-xs text-gray-500 transition-colors duration-200 group-hover:text-gray-300 sm:text-sm">{[year, metadata].filter(Boolean).join(" · ")}</p>
    </button>
    {onFavorite && <button type="button" onClick={onFavorite} aria-label={isFavorite ? `Remove ${title} from favorites` : `Save ${title} to favorites`} className={`absolute bottom-[3.15rem] right-2.5 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-white/15 bg-black/65 text-base opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 hover:scale-110 hover:border-red-300/60 hover:bg-red-600 focus:translate-y-0 focus:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 ${isFavorite ? "!border-red-400/60 !bg-red-600 !text-white !opacity-100" : "text-white"}`}>{isFavorite ? <FaHeart /> : <FaRegHeart />}</button>}
  </article>;
};

const ResultSkeletonRow = ({ title }) => (
  <section className="mx-auto mt-6 max-w-7xl px-5 sm:px-8" aria-label={`Loading ${title} results`}>
    <div className="mb-4 h-6 w-28 animate-pulse rounded bg-white/10" />
    <div className="flex gap-4 overflow-hidden">{Array.from({ length: 7 }, (_, index) => <div key={index} className="w-[calc((100vw-3.25rem)/2.2)] shrink-0 animate-pulse sm:w-[calc((100vw-5rem)/3.2)] lg:w-[calc((100vw-8rem)/4.5)] xl:w-[calc((80rem-5rem)/4.5)]"><div className="aspect-[2/3] rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-white/[0.08]" /><div className="mt-3 h-4 w-4/5 rounded bg-white/10" /><div className="mt-2 h-3 w-3/5 rounded bg-white/[0.07]" /></div>)}</div>
  </section>
);

const Search = () => {
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const { username, keyword } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const requestedType = searchParams.get("type") || "All";
  const searchType = requestedType === "Content" || requestedType === "Actors" ? requestedType : "All";
  const userInfo = useSelector((state) => state.note.users);
  const currentUser = useSelector((state) => state.note.currentUser);
  const activeUsername = currentUser?.username || username || "guest";
  const favorites = userInfo.find((user) => user.username === activeUsername)?.favorites || [];
  const activeSearch = (keyword || "").trim();

  useEffect(() => {
    if (!currentUser && !username) {
      const timer = window.setTimeout(() => setShowAuthPopup(true), 3000);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [currentUser, username]);

  const { data: cachedAll } = useCachedCombinedSearchQuery(activeSearch);
  const { data, isLoading, error } = useCombinedSearchQuery(activeSearch, searchType);
  const movies = data?.movies || [];
  const actors = data?.actors || [];
  const categorySource = searchType === "All" ? data : cachedAll;
  const allMovies = categorySource?.movies || [];
  const allActors = categorySource?.actors || [];
  const filters = [
    { value: "All", label: "All", count: allMovies.length + allActors.length },
    ...(allMovies.length ? [{ value: "Content", label: "Movies", count: allMovies.length }] : []),
    ...(allActors.length ? [{ value: "Actors", label: "Actors", count: allActors.length }] : []),
  ];
  if (searchType !== "All" && !filters.some((filter) => filter.value === searchType)) filters.push({ value: searchType, label: searchType === "Content" ? "Movies" : "Actors", count: movies.length + actors.length });
  const hasResults = movies.length > 0 || actors.length > 0;

  const changeFilter = (value) => {
    const params = new URLSearchParams(searchParams);
    if (value === "All") params.delete("type");
    else params.set("type", value);
    const suffix = params.toString();
    navigate(`${location.pathname}${suffix ? `?${suffix}` : ""}`, { replace: true });
  };
  const openMovie = (id) => currentUser ? navigate(`/details/${activeUsername}/${id}`) : setShowAuthPopup(true);
  const openActor = (id) => currentUser ? navigate(`/actor/${activeUsername}/${id}`) : setShowAuthPopup(true);

  const setFavorite = async (id) => {
    if (!currentUser) return setShowAuthPopup(true);
    if (favorites.some((item) => item.id === id)) {
      dispatch(deleteFav({ username: activeUsername, favId: id }));
      toast.info("Removed from favorites", { autoClose: 1000 });
      return;
    }
    try {
      const show = await movieApi.getShow(id);
      dispatch(addFav({ username: activeUsername, favorite: { id: show.id, name: show.name, img: show.image?.medium, type: show.type, genres: (show.genres || []).join(", "), rating: show.rating?.average || "N/A", year: show.premiered } }));
      toast.success("Added to favorites", { autoClose: 1000 });
    } catch {
      toast.error("Could not add this title to favorites");
    }
  };

  const resultCount = movies.length + actors.length;
  const showHeroHome = location.pathname === "/" && !activeSearch && !hasResults && !error;

  return (
    <div className={`min-h-[calc(100vh-3.5rem)] bg-transparent text-white ${activeSearch ? "pt-16 sm:pt-[4.5rem]" : ""}`}>
      <ToastContainer position="top-right" />
      <AuthPopup isOpen={showAuthPopup} dismissible={!!currentUser || !!username} title="Login to keep watching" subtitle="Sign in to save favorites and open show or actor details." onClose={() => setShowAuthPopup(false)} onSuccess={(user) => { setShowAuthPopup(false); navigate(keyword ? `/search/${user.username}/${encodeURIComponent(keyword)}` : "/"); }} />
      {showHeroHome && <SearchHero onOpenDetails={openMovie} />}

      {activeSearch && isLoading && <>{(searchType === "All" || searchType === "Content") && <ResultSkeletonRow title="show" />}{(searchType === "All" || searchType === "Actors") && <ResultSkeletonRow title="actor" />}</>}
      {activeSearch && !isLoading && !hasResults && (error || data?.errors?.length ? <div className="mx-auto mt-8 max-w-5xl px-5 sm:px-8"><ErrorState title="Search unavailable" message="Search results couldn’t be loaded right now. Please try again later." /></div> : <p className="mx-auto mt-8 max-w-7xl px-5 text-gray-300 sm:px-8">No results found for “{activeSearch}”.</p>)}

      {activeSearch && hasResults && <div className="mx-auto mt-5 flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><p className="text-sm text-gray-400">{resultCount} {resultCount === 1 ? "result" : "results"} for <span className="text-gray-200">“{activeSearch}”</span>{!!data?.errors?.length && <span className="ml-2 text-amber-300">Some sources unavailable</span>}</p><div className="inline-flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-black/30 p-1">{filters.map((filter) => <button key={filter.value} type="button" onClick={() => changeFilter(filter.value)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${searchType === filter.value ? "bg-red-600 font-semibold text-white" : "text-gray-300 hover:bg-white/10"}`}>{filter.label}<span className="ml-1.5 opacity-65">{filter.count}</span></button>)}</div></div>}

      {(searchType === "All" || searchType === "Content") && movies.length > 0 && <section className="mx-auto mt-6 max-w-7xl px-5 sm:px-8"><h2 className="mb-3 text-lg font-semibold">Shows</h2><div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3">{movies.map(({ show }) => <PosterCard key={show.id} image={show.image?.original || show.image?.medium} title={show.name || "Untitled"} year={show.premiered ? new Date(show.premiered).getFullYear() : null} metadata={show.genres?.slice(0, 2).join(" / ")} rating={show.rating?.average} isFavorite={favorites.some((item) => item.id === show.id)} onFavorite={() => setFavorite(show.id)} onOpen={() => openMovie(show.id)} />)}</div></section>}
      {(searchType === "All" || searchType === "Actors") && actors.length > 0 && <section className="mx-auto mt-6 max-w-7xl px-5 pb-10 sm:px-8"><h2 className="mb-3 text-lg font-semibold">Actors</h2><div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3">{actors.map(({ person }) => <PosterCard key={person.id} image={person.image?.original || person.image?.medium} title={person.name || "Unknown actor"} year={person.birthday || null} metadata={person.gender} onOpen={() => openActor(person.id)} />)}</div></section>}
    </div>
  );
};

export default Search;
