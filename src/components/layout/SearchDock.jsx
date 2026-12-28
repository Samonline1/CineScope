import React, { useEffect, useState } from "react";
import { FaCheck, FaChevronDown, FaSearch, FaTv, FaUser } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCachedCombinedSearchQuery, useCombinedSearchQuery } from "../../features/movies/queries";
import { readSearchHistory, saveSearchHistory } from "../../utils/searchHistory";

const SearchDock = () => {
  const { username, keyword } = useParams();
  const currentUser = useSelector((state) => state.note.currentUser);
  const activeUsername = currentUser?.username || username || "guest";
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const storedSearch = typeof window === "undefined" ? "" : window.sessionStorage.getItem("cinescope:last-search") || "";
  const [input, setInput] = useState(keyword || storedSearch);
  const [lastSearch, setLastSearch] = useState(keyword || storedSearch);
  const requestedType = searchParams.get("type") || "All";
  const searchType = requestedType === "Content" || requestedType === "Actors" ? requestedType : "All";
  const [selectedFilter, setSelectedFilter] = useState(searchType);
  const [filterOpen, setFilterOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [debouncedInput, setDebouncedInput] = useState("");

  useEffect(() => {
    const term = input.trim();
    if (!term) {
      setDebouncedInput("");
      return undefined;
    }
    const timer = window.setTimeout(() => setDebouncedInput(term), 3000);
    return () => window.clearTimeout(timer);
  }, [input]);

  useEffect(() => {
    setSelectedFilter(searchType);
  }, [searchType]);

  useEffect(() => {
    if (keyword) {
      setInput(keyword);
      setLastSearch(keyword);
    }
  }, [keyword]);

  const { data } = useCachedCombinedSearchQuery(lastSearch);
  const { data: suggestionData, isFetching: suggestionsLoading } = useCombinedSearchQuery(debouncedInput, "All");
  const suggestionsVisible = suggestionsOpen && !!debouncedInput && debouncedInput.toLowerCase() === input.trim().toLowerCase();
  const recentMatches = suggestionsVisible ? readSearchHistory().filter((entry) => entry.term.toLowerCase().includes(debouncedInput.toLowerCase())).slice(0, 3) : [];
  const showSuggestions = (suggestionData?.movies || []).slice(0, 4);
  const actorSuggestions = (suggestionData?.actors || []).slice(0, 3);
  const movies = data?.movies || [];
  const actors = data?.actors || [];
  const filters = [
    { value: "All", label: "All" },
    ...(movies.length ? [{ value: "Content", label: "Movies" }] : []),
    ...(actors.length ? [{ value: "Actors", label: "Actors" }] : []),
  ];
  if (searchType !== "All" && !filters.some((filter) => filter.value === searchType)) {
    filters.push({ value: searchType, label: searchType === "Content" ? "Movies" : searchType });
  }
  const activeFilter = filters.some((filter) => filter.value === selectedFilter) ? selectedFilter : "All";
  const activeFilterLabel = filters.find((filter) => filter.value === activeFilter)?.label || "All";

  const submit = (event) => {
    event.preventDefault();
    const term = input.trim();
    if (!term) return;
    setSuggestionsOpen(false);
    window.sessionStorage.setItem("cinescope:last-search", term);
    saveSearchHistory(term, activeFilter);
    setLastSearch(term);
    const params = new URLSearchParams();
    if (activeFilter !== "All") params.set("type", activeFilter);
    const suffix = params.toString();
    navigate(`/search/${activeUsername}/${encodeURIComponent(term)}${suffix ? `?${suffix}` : ""}`);
  };

  const chooseSuggestion = (term, type = activeFilter) => {
    const category = type === "Actors" ? "Actors" : type === "Content" ? "Content" : "All";
    const normalized = term.trim();
    if (!normalized) return;
    setInput(normalized);
    setSelectedFilter(category);
    setSuggestionsOpen(false);
    window.sessionStorage.setItem("cinescope:last-search", normalized);
    saveSearchHistory(normalized, category);
    const suffix = category === "All" ? "" : `?type=${category}`;
    navigate(`/search/${activeUsername}/${encodeURIComponent(normalized)}${suffix}`);
  };

  return (
    <form onSubmit={submit} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") setSuggestionsOpen(false); }} className="fixed inset-x-0 bottom-3 z-50 mx-auto flex w-[calc(100%-1.25rem)] max-w-3xl items-center gap-2 rounded-full border border-white/10 bg-[#171717]/95 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:bottom-5 sm:gap-2.5 sm:p-2">
      {suggestionsVisible && <div className="absolute bottom-[calc(100%+0.75rem)] left-0 right-0 max-h-[min(65vh,30rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#121214]/[0.98] p-2 shadow-[0_20px_65px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.04] backdrop-blur-2xl">
        <div className="flex items-center justify-between px-2.5 pb-2 pt-1"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">Suggestions for “{debouncedInput}”</p>{suggestionsLoading && <span className="text-[10px] text-gray-500">Searching…</span>}</div>
        {recentMatches.length > 0 && <div className="mb-2 border-b border-white/[0.07] pb-2"><p className="px-2.5 pb-1 text-[9px] uppercase tracking-[0.14em] text-gray-600">Recent</p>{recentMatches.map((entry) => <button key={`${entry.term}-${entry.category}`} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(entry.term, entry.category)} className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs text-gray-300 transition hover:bg-white/[0.06] hover:text-white"><span className="truncate">{entry.term}</span><span className="ml-3 shrink-0 text-[10px] text-gray-500">{entry.category === "Content" ? "Movies" : entry.category}</span></button>)}</div>}
        {showSuggestions.length > 0 && <div className="mb-1"><p className="px-2.5 pb-1 text-[9px] uppercase tracking-[0.14em] text-gray-600">Shows</p>{showSuggestions.map(({ show }) => <button key={`show-${show.id}`} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(show.name, "Content")} className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-white/[0.06]"><span className="flex h-9 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white/[0.05] text-gray-500">{show.image?.medium ? <img src={show.image.medium} alt="" loading="lazy" className="h-full w-full object-cover" /> : <FaTv className="text-xs" />}</span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-gray-100">{show.name}</span><span className="mt-0.5 block truncate text-[10px] text-gray-500">{[show.premiered?.slice(0, 4), show.genres?.slice(0, 2).join(" · ")].filter(Boolean).join(" · ") || "TV show"}</span></span><FaSearch className="mr-1 text-[10px] text-gray-600" /></button>)}</div>}
        {actorSuggestions.length > 0 && <div><p className="px-2.5 pb-1 text-[9px] uppercase tracking-[0.14em] text-gray-600">People</p>{actorSuggestions.map(({ person }) => <button key={`person-${person.id}`} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(person.name, "Actors")} className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-white/[0.06]"><span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/[0.05] text-gray-500">{person.image?.medium ? <img src={person.image.medium} alt="" loading="lazy" className="h-full w-full object-cover" /> : <FaUser className="text-xs" />}</span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-gray-100">{person.name}</span><span className="mt-0.5 block truncate text-[10px] text-gray-500">{[person.country?.name, person.gender].filter(Boolean).join(" · ") || "Person"}</span></span><FaSearch className="mr-1 text-[10px] text-gray-600" /></button>)}</div>}
        {!suggestionsLoading && !showSuggestions.length && !actorSuggestions.length && !recentMatches.length && <p className="px-2.5 py-4 text-center text-xs text-gray-500">No matching shows or people found.</p>}
      </div>}
      <input value={input} onFocus={() => setSuggestionsOpen(true)} onChange={(event) => { setInput(event.target.value); setSuggestionsOpen(true); }} aria-label="Search shows and actors" placeholder="Search shows and actors" className="h-10 min-w-0 flex-1 rounded-full bg-white/[0.045] px-4 text-sm text-white outline-none ring-1 ring-white/[0.07] transition placeholder:text-gray-500 focus:ring-red-500/60 sm:h-11 sm:px-5" />
      <div className="relative shrink-0">
        <button type="button" aria-label="Filter search results" aria-haspopup="listbox" aria-expanded={filterOpen} onClick={() => setFilterOpen((open) => !open)} onKeyDown={(event) => { if (event.key === "Escape") setFilterOpen(false); }} className={`flex h-10 min-w-[4.6rem] items-center justify-between gap-2 rounded-full border px-3 text-xs font-medium transition sm:h-11 sm:min-w-[5rem] sm:px-3.5 sm:text-sm ${filterOpen ? "border-red-400/50 bg-white/[0.08] text-white shadow-[0_0_0_3px_rgba(239,68,68,0.08)]" : "border-white/10 bg-white/[0.045] text-gray-200 hover:border-white/20 hover:bg-white/[0.07]"}`}>
          <span>{activeFilterLabel}</span><FaChevronDown className={`text-[9px] text-gray-400 transition-transform duration-200 ${filterOpen ? "rotate-180" : ""}`} />
        </button>
        {filterOpen && <>
          <button type="button" aria-label="Close filter menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setFilterOpen(false)} />
          <div role="listbox" aria-label="Search category" className="absolute bottom-[calc(100%+0.65rem)] right-0 z-50 w-40 overflow-hidden rounded-2xl border border-white/10 bg-[#171719]/[0.98] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.7)] ring-1 ring-white/[0.04] backdrop-blur-2xl">
            <p className="px-2.5 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gray-500">Search in</p>
            {filters.map((filter) => <button key={filter.value} type="button" role="option" aria-selected={activeFilter === filter.value} onClick={() => { setSelectedFilter(filter.value); setFilterOpen(false); }} className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition sm:text-sm ${activeFilter === filter.value ? "bg-red-500/15 font-semibold text-white" : "text-gray-300 hover:bg-white/[0.07] hover:text-white"}`}><span>{filter.label}</span>{activeFilter === filter.value && <FaCheck className="text-[10px] text-red-400" />}</button>)}
          </div>
        </>}
      </div>
      <button type="submit" aria-label="Search" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg shadow-red-950/40 transition hover:scale-105 hover:from-red-400 hover:to-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 sm:h-11 sm:w-11"><FaSearch className="text-sm" /></button>
    </form>
  );
};

export default SearchDock;
