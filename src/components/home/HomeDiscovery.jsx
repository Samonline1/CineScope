import React, { useState } from "react";
import { FaPlay, FaStar, FaRegImage } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useCombinedSearchQuery } from "../../features/movies/queries";
import { readSearchHistory } from "../../utils/searchHistory";
import ErrorState from "../shared/ErrorState";
import RecentSearches from "./RecentSearches";

// Add a supplied direct preview URL by TVmaze show ID to enable autoplay on hover.
const previewVideoById = {};

const FeaturedSkeleton = () => <div className="flex gap-3 overflow-hidden pb-2 sm:gap-4"><div className="h-[14rem] w-[78vw] shrink-0 animate-pulse rounded-2xl bg-white/[0.08] sm:h-[19rem] sm:w-[min(68vw,48rem)]" />{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-[14rem] w-36 shrink-0 animate-pulse rounded-2xl bg-white/[0.06] sm:h-[19rem] sm:w-56" />)}</div>;

const DefaultHome = () => {
  const navigate = useNavigate();
  const { username } = useParams();
  const activeUsername = username || "guest";
  const { data, isLoading, isError } = useCombinedSearchQuery("the", "Content");
  const shows = data?.movies || [];
  const history = readSearchHistory().slice(0, 8);
  const [activeId, setActiveId] = useState(null);
  const openHistory = (entry) => navigate(`/search/${activeUsername}/${encodeURIComponent(entry.term)}${entry.category === "All" ? "" : `?type=${entry.category}`}`);

  return (
    <main className="mx-auto max-w-7xl px-5 pb-10 pt-8 text-white sm:px-8 sm:pb-14 sm:pt-10">
      <RecentSearches entries={history} onOpen={openHistory} />
      <section className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#242424] via-[#151515] to-[#310e16] px-5 py-7 sm:mb-8 sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-red-700/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-300">CineScope discovery</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Find your next favorite</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">Browse featured shows, then search TV titles and actors. Open a title for details and credits available from its source.</p>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-4 sm:mb-4"><h2 className="text-xl font-semibold sm:text-2xl">Featured shows</h2></div>
        {isLoading ? <FeaturedSkeleton /> : isError || shows.length === 0 ? <ErrorState compact title="Featured shows unavailable" message="We couldn’t load featured shows right now." /> : (
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 sm:gap-4">
            {shows.slice(0, 18).map(({ show }, index) => {
              const isActive = activeId === show.id;
              const videoSrc = previewVideoById[show.id];
              const summary = (show.summary || "Open to see available title information.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
              return <article key={show.id} onMouseEnter={() => setActiveId(show.id)} onMouseLeave={() => setActiveId(null)} onFocus={() => setActiveId(show.id)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveId(null); }} onClick={() => setActiveId((current) => current === show.id ? null : show.id)} className={`group relative h-[14rem] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#181818] transition-[width,border-color,box-shadow] duration-500 sm:h-[19rem] ${isActive ? "w-[80vw] border-white/20 shadow-2xl shadow-black/50 sm:w-[min(68vw,48rem)]" : "w-[9.5rem] sm:w-48 lg:w-56"}`}>
                {videoSrc ? <video key={videoSrc} src={videoSrc} poster={show.image?.original || show.image?.medium} className="absolute inset-0 h-full w-full object-cover" autoPlay={isActive} muted loop playsInline preload={isActive ? "auto" : "none"} /> : show.image?.original || show.image?.medium ? <img src={show.image.original || show.image.medium} alt={show.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.classList.remove("hidden"); }} /> : null}
                <div className={`${show.image?.original || show.image?.medium ? "hidden " : ""}absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#272727] to-[#111] text-white/30`}><FaRegImage className="text-4xl" /></div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />
                {show.rating?.average && <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold"><FaStar className="text-amber-300" />{show.rating.average}</span>}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5"><h3 className={`${isActive ? "text-lg sm:text-2xl" : "line-clamp-2 text-sm sm:text-base"} font-bold leading-tight`}>{show.name}</h3>
                  {isActive && <><p className="mt-1 line-clamp-2 max-w-2xl text-xs text-gray-300 sm:mt-2 sm:text-sm">{summary}</p><div className="mt-3 flex flex-wrap items-center gap-2"><button type="button" onClick={(event) => { event.stopPropagation(); navigate(`/details/${activeUsername}/${show.id}`); }} className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-black transition hover:bg-gray-200 sm:text-sm"><FaPlay className="text-[10px]" /> More details</button><span className="rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] text-gray-200 sm:text-xs">{[show.premiered ? new Date(show.premiered).getFullYear() : null, show.type, show.genres?.slice(0, 2).join(" / ")].filter(Boolean).join(" · ")}</span></div></>}
                </div>
              </article>;
            })}
          </div>
        )}
      </section>


    </main>
  );
};

export default DefaultHome;
