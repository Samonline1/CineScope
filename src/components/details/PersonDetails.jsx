import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { usePersonCreditsQuery } from "../../features/movies/queries";
import DetailSkeleton from "../shared/DetailSkeleton";
import MediaImage from "../shared/MediaImage";
import ErrorState from "../shared/ErrorState";

const Actor = () => {
  const { id, username } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError } = usePersonCreditsQuery(id);

  if (isLoading) return <DetailSkeleton castTitle="Known for" />;
  if (isError || !data?.person) return <div className="mx-auto max-w-5xl px-5 pt-20"><ErrorState title="Profile unavailable" message="We couldn’t load this person’s profile. Try again, or return home." /></div>;

  const person = data.person;
  const image = person.image?.original || person.image?.medium;
  const credits = [...(data.cast || []), ...(data.crew || [])]
    .map((credit) => credit?._embedded?.show || credit?.show)
    .filter((show, index, all) => show?.id && all.findIndex((item) => item?.id === show.id) === index)
    .slice(0, 24);
  const details = [
    { label: "Born", value: person.birthday },
    { label: "Country", value: person.country?.name },
    { label: "Gender", value: person.gender },
    { label: "Died", value: person.deathday },
  ].filter((item) => item.value);

  return (
    <article className="min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#0b0b0b] pb-20 text-white">
      <section className="relative left-1/2 -ml-[50vw] -mt-14 h-[22rem] w-screen max-w-none overflow-hidden bg-[#161616] sm:-mt-[62px] sm:h-[28rem] lg:h-[31rem]">
        <MediaImage src={image} alt={`${person.name} backdrop`} className="absolute inset-0 h-full w-full opacity-65" imageClassName="h-full w-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-[#0b0b0b]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/10" />
      </section>

      <section className="relative z-10 mx-auto -mt-28 grid max-w-4xl grid-cols-[7rem_minmax(0,1fr)] items-end gap-4 px-2 sm:-mt-36 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-7 sm:px-4">
        <MediaImage src={image} alt={person.name} className="aspect-[2/3] w-full rounded-xl border border-white/10 shadow-2xl shadow-black/60 sm:rounded-2xl" imageClassName="h-full w-full object-cover object-top" />
        <div className="min-w-0 pb-1 sm:pb-2">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-red-300 sm:text-sm">TV and film credits</p>
          <h1 className="line-clamp-3 text-2xl font-bold leading-tight sm:text-4xl">{person.name}</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-200 sm:text-sm">
            {person.gender && <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1">{person.gender}</span>}
            {person.country?.name && <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1">{person.country.name}</span>}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-4xl gap-9 px-2 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10 sm:px-4">
        <section className="min-w-0">
          <h2 className="text-xl font-semibold sm:text-2xl">Profile</h2>
          {details.length ? <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">{details.map(({ label, value }) => <div key={label} className="rounded-xl border border-white/10 bg-white/[0.025] p-3"><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-1 text-sm text-gray-200">{value}</dd></div>)}</dl> : <p className="mt-3 text-sm text-gray-400">TVmaze has no additional profile details for this person.</p>}

          <section className="mt-9">
            <h2 className="text-xl font-semibold sm:text-2xl">Known for</h2>
            {credits.length ? <div className="mt-4 flex snap-x gap-4 overflow-x-auto pb-3">{credits.map((show) => <button key={show.id} type="button" onClick={() => navigate(`/details/${username || "guest"}/${show.id}`)} className="group w-36 shrink-0 snap-start text-left sm:w-40 lg:w-44">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:-translate-y-1 group-hover:border-red-500/70"><MediaImage src={show.image?.original || show.image?.medium} alt={show.name} className="h-full w-full" imageClassName="h-full w-full object-cover transition group-hover:scale-[1.04]" />{show.rating?.average && <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-1 text-xs"><FaStar className="text-amber-300" />{show.rating.average}</span>}</div>
              <span className="mt-2 block truncate text-sm font-semibold">{show.name}</span><span className="mt-1 block truncate text-xs text-gray-400">{show.premiered ? new Date(show.premiered).getFullYear() : show.type || "TV credit"}{show.genres?.length ? ` · ${show.genres.slice(0, 2).join(" / ")}` : ""}</span>
            </button>)}</div> : <p className="mt-3 text-sm text-gray-400">No TVmaze credits are available.</p>}
          </section>
        </section>

        <aside className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:self-start">
          <h2 className="text-sm font-semibold text-gray-200">At a glance</h2>
          <p className="mt-3 text-sm text-gray-400">{credits.length} TVmaze {credits.length === 1 ? "credit" : "credits"} shown</p>
          {person.country?.name && <p className="mt-2 text-sm text-gray-400">Country: <span className="text-gray-200">{person.country.name}</span></p>}
          {person.url && <a href={person.url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-red-400 hover:text-red-300">TVmaze profile ↗</a>}
        </aside>
      </div>
    </article>
  );
};

export default Actor;
