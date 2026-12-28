import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useShowCastQuery, useShowEpisodesQuery, useShowQuery } from "../../features/movies/queries";
import DetailSkeleton from "../shared/DetailSkeleton";
import MediaImage from "../shared/MediaImage";
import ErrorState from "../shared/ErrorState";

const CastCard = ({ person, character, showCharacter, onOpen }) => {
  const image = showCharacter ? character?.image?.original || character?.image?.medium : person.image?.original || person.image?.medium;
  const imageAlt = showCharacter ? character?.name || "Character" : person.name;

  return <button type="button" onClick={onOpen} className="group flex w-32 shrink-0 snap-start flex-col text-left sm:w-36">
    <MediaImage src={image} alt={imageAlt} className="h-40 w-32 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 group-hover:-translate-y-1 group-hover:border-red-400/60 group-hover:shadow-xl group-hover:shadow-red-950/20 sm:h-44 sm:w-36" imageClassName="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" iconClassName="text-2xl" loading="eager" />
    <span className="mt-2 flex h-[4.5rem] w-full flex-col overflow-hidden">
      <span className="line-clamp-2 text-xs font-semibold leading-[1.125rem] sm:text-sm sm:leading-5">{showCharacter ? character?.name || "Character image unavailable" : person.name}</span>
      <span className="mt-1 line-clamp-2 text-[11px] leading-4 text-gray-400">{showCharacter ? person.name : character?.name || "Cast"}</span>
    </span>
  </button>;
};

const MovieDetails = () => {
  const { id, username } = useParams();
  const navigate = useNavigate();
  const { data: show, isLoading, isError } = useShowQuery(id);
  const { data: cast = [], isLoading: castLoading } = useShowCastQuery(id);
  const { data: episodes = [], isLoading: episodesLoading } = useShowEpisodesQuery(id);
  const [detailTab, setDetailTab] = useState("cast");
  const [castView, setCastView] = useState("actors");

  if (isLoading) return <DetailSkeleton />;
  if (isError || !show) return <div className="mx-auto max-w-5xl px-5 pt-20"><ErrorState title="Title unavailable" message="We couldn’t load this title. Try again, or return home." /></div>;

  const poster = show.image?.original || show.image?.medium;
  const summary = (show.summary || "No overview is available for this title.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const year = show.premiered ? new Date(show.premiered).getFullYear() : null;
  const details = [
    { label: "Format", value: show.type },
    { label: "Premiered", value: year },
    { label: "Runtime", value: show.averageRuntime ? `${show.averageRuntime} min` : null },
    { label: "Status", value: show.status },
    { label: "Language", value: show.language },
    { label: "Network", value: show.network?.name || show.webChannel?.name },
    { label: "Country", value: show.network?.country?.name },
  ].filter((detail) => detail.value);

  return (
    <article className="min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#0b0b0b] pb-20 text-white">
      <section className="relative left-1/2 -ml-[50vw] -mt-14 h-[22rem] w-screen max-w-none overflow-hidden bg-[#161616] sm:-mt-[62px] sm:h-[28rem] lg:h-[31rem]">
        <MediaImage src={poster} alt={`${show.name} backdrop`} className="absolute inset-0 h-full w-full opacity-75" imageClassName="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-[#0b0b0b]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/10" />
      </section>

      <section className="relative z-10 mx-auto -mt-28 grid max-w-4xl grid-cols-[7rem_minmax(0,1fr)] items-end gap-4 px-2 sm:-mt-36 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-7 sm:px-4">
        <MediaImage src={poster} alt={`${show.name} poster`} className="aspect-[2/3] w-full rounded-xl border border-white/10 shadow-2xl shadow-black/60 sm:rounded-2xl" imageClassName="h-full w-full object-cover object-center" />
        <div className="min-w-0 pb-1 sm:pb-2">
          <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-300 sm:text-sm">{show.type && <span>{show.type}</span>}{year && <><span>•</span><span>{year}</span></>}{show.averageRuntime && <><span>•</span><span>{show.averageRuntime} min</span></>}{show.rating?.average && <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-white"><FaStar className="text-amber-300" />{show.rating.average}</span>}</div>
          <h1 className="line-clamp-3 text-2xl font-bold leading-tight sm:text-4xl">{show.name}</h1>
          <div className="mt-3 flex flex-wrap gap-1.5">{show.genres?.map((genre) => <span key={genre} className="rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[11px] text-gray-200 sm:text-xs">{genre}</span>)}</div>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-4xl gap-9 px-2 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10 sm:px-4">
        <div className="min-w-0">
          <section>
            <h2 className="text-xl font-semibold sm:text-2xl">Overview</h2>
            <p className="mt-3 text-sm leading-7 text-gray-300 sm:text-base">{summary}</p>
            {show.officialSite && <a className="mt-4 inline-block text-sm text-red-400 hover:text-red-300" href={show.officialSite} target="_blank" rel="noreferrer">Official site ↗</a>}
          </section>

          {(cast.length > 0 || episodes.length > 0 || castLoading || episodesLoading) && <section className="mt-9">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold sm:text-2xl">Show details</h2><div className="inline-flex rounded-full border border-white/10 bg-white/[0.035] p-1" role="tablist" aria-label="Show details"><button type="button" role="tab" aria-selected={detailTab === "cast"} onClick={() => setDetailTab("cast")} className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${detailTab === "cast" ? "bg-red-600 text-white shadow-lg shadow-red-950/30" : "text-gray-400 hover:text-white"}`}>Cast{cast.length > 0 && <span className="ml-1.5 opacity-70">{cast.length}</span>}</button>{episodes.length > 0 && <button type="button" role="tab" aria-selected={detailTab === "episodes"} onClick={() => setDetailTab("episodes")} className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${detailTab === "episodes" ? "bg-red-600 text-white shadow-lg shadow-red-950/30" : "text-gray-400 hover:text-white"}`}>Episodes<span className="ml-1.5 opacity-70">{episodes.length}</span></button>}</div></div>
            {detailTab === "cast" && <>
              {cast.length > 0 && <div className="mb-3 inline-flex rounded-full border border-white/[0.08] bg-black/25 p-0.5" aria-label="Cast display mode"><button type="button" onClick={() => setCastView("actors")} className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${castView === "actors" ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-200"}`}>Actors</button><button type="button" onClick={() => setCastView("characters")} className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${castView === "characters" ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-200"}`}>Characters</button></div>}
              {castLoading ? <div className="mt-1 flex gap-3 overflow-hidden sm:gap-4">{Array.from({ length: 5 }, (_, index) => <div key={index} className="w-32 shrink-0 animate-pulse sm:w-36"><div className="h-40 w-32 rounded-2xl bg-white/10 sm:h-44 sm:w-36" /><div className="mt-2 h-3 w-4/5 rounded bg-white/10" /><div className="mt-2 h-3 w-3/5 rounded bg-white/[0.07]" /></div>)}</div> : cast.length ? <div className="flex snap-x gap-3 overflow-x-auto pb-3 sm:gap-4">{cast.map(({ person, character }) => <CastCard key={person.id} person={person} character={character} showCharacter={castView === "characters"} onOpen={() => navigate(`/actor/${username || "guest"}/${person.id}`)} />)}</div> : <p className="text-sm text-gray-400">No cast information is available.</p>}
            </>}
            {detailTab === "episodes" && episodes.length > 0 && <div className="grid gap-4 sm:grid-cols-2">{episodes.map((episode) => {
              const episodeStill = episode.image?.original || episode.image?.medium;
              const episodeSummary = episode.summary?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
              const episodeCode = [episode.season != null ? `S${String(episode.season).padStart(2, "0")}` : null, episode.number != null ? `E${String(episode.number).padStart(2, "0")}` : null].filter(Boolean).join(" · ");
              return <article key={episode.id} className="group/episode relative isolate flex h-52 min-w-0 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#181818] shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/40 sm:h-60">
                <MediaImage src={episodeStill} alt={episode.name ? `${episode.name} episode still` : "Episode still"} className="absolute inset-0 z-0 h-full w-full" imageClassName="h-full w-full object-cover object-center transition duration-700 group-hover/episode:scale-105" iconClassName="text-4xl" />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/75 to-black/5" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4"><span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">{episodeCode || "Episode"}</span>{episode.runtime && <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] text-gray-200 backdrop-blur-md">{episode.runtime} min</span>}</div>
                <div className="relative z-20 p-3.5 sm:p-4"><h3 className="line-clamp-1 text-base font-bold tracking-tight text-white sm:text-lg">{episode.name || `Episode ${episode.number ?? ""}`}</h3><p className="mt-1 text-[11px] font-medium text-gray-300">{[episode.airdate, episode.season != null ? `Season ${episode.season}` : null].filter(Boolean).join(" · ")}</p>{episodeSummary && <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-5 text-gray-200/90 sm:text-sm">{episodeSummary}</p>}</div>
              </article>;
            })}</div>}
          </section>}
        </div>

        <aside className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:self-start">
          <h2 className="text-sm font-semibold text-gray-200">Title information</h2>
          <dl className="mt-3 space-y-3 text-sm">
            {details.map(({ label, value }) => <div key={label} className="border-b border-white/[0.07] pb-2 last:border-0"><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-0.5 text-gray-200">{value}</dd></div>)}
          </dl>
        </aside>
      </div>
    </article>
  );
};

export default MovieDetails;
