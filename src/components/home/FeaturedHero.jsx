import React, { useEffect, useState } from "react";
import { FaArrowRight, FaStar } from "react-icons/fa";
import HomeDiscovery from "./HomeDiscovery";
import SiteFooter from "../layout/SiteFooter";
import { useCombinedSearchQuery } from "../../features/movies/queries";
import MediaImage from "../shared/MediaImage";

const SearchHero = ({ onOpenDetails }) => {
  const { data, isLoading } = useCombinedSearchQuery("the", "Content");
  const shows = (data?.movies || []).map((result) => result.show).filter(Boolean).slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const active = shows[activeIndex];
  const previous = shows[previousIndex];
  const summary = (active?.summary || "Explore available show details, genres, and cast information.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  useEffect(() => {
    if (shows.length < 2 || isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setPreviousIndex(activeIndex);
      setActiveIndex((activeIndex + 1) % shows.length);
    }, 6400);
    return () => window.clearInterval(timer);
  }, [activeIndex, shows.length, isPaused]);

  useEffect(() => {
    setActiveIndex(0);
    setPreviousIndex(0);
  }, [shows.length]);

  return (
    <section className="relative overflow-hidden bg-[#0b0b0b]">
      <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} className="relative mx-auto h-[26rem] max-w-[1500px] overflow-hidden sm:h-[29rem] lg:h-[33rem]">
        {previous?.image && previousIndex !== activeIndex && <img key={`previous-${previous.id}`} src={previous.image.original || previous.image.medium} alt="" className="hero-slide-exit absolute inset-0 h-full w-full object-cover object-center" />}
        {active?.image && <img key={active.id} src={active.image.original || active.image.medium} alt="" className="hero-slide-enter absolute inset-0 h-full w-full object-cover object-center" />}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b0b_0%,rgba(11,11,11,0.94)_20%,rgba(11,11,11,0.72)_39%,rgba(11,11,11,0.28)_62%,rgba(11,11,11,0.08)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/35 via-35% to-transparent" />
        <div className="relative z-10 flex h-full items-end px-4 pb-6 sm:px-8 sm:pb-9 lg:px-12 lg:pb-12">
          <div key={active?.id || "featured-empty"} className="hero-copy-enter w-full max-w-[34rem] sm:max-w-[39rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-300 sm:text-xs sm:tracking-[0.24em]">CineScope <span aria-hidden="true">·</span> Featured shows</p>
            <h1 className="mt-2 line-clamp-2 text-[1.8rem] font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{isLoading ? "Finding featured shows" : active?.name || "Discover your next show"}</h1>
            {active?.rating?.average && <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-200"><FaStar className="text-amber-300" />{active.rating.average}</p>}
            <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-5 text-gray-200 sm:mt-3 sm:text-sm sm:leading-6">{isLoading ? "Loading show details..." : summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5">
              <button type="button" disabled={!active} onClick={() => active && onOpenDetails(active.id)} className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60 sm:px-4 sm:py-2.5 sm:text-sm">More details <FaArrowRight className="text-[10px]" /></button>
              {active?.genres?.slice(0, 2).map((genre) => <span key={genre} className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 text-[10px] text-gray-200 sm:px-3 sm:text-xs">{genre}</span>)}
            </div>
            {shows.length > 1 && <div className="mt-4 flex gap-1.5" aria-label="Slideshow progress">{shows.map((show, index) => <span key={show.id} className={`h-1 rounded-full transition-all duration-700 ${index === activeIndex ? "w-8 bg-red-500" : "w-3 bg-white/35"}`} />)}</div>}
          </div>
        </div>
      </div>

      <div className="relative z-10"><HomeDiscovery /><SiteFooter /></div>
    </section>
  );
};

export default SearchHero;
