import React from "react";

const DetailSkeleton = ({ castTitle = "Cast" }) => (
  <article className="min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#0b0b0b] pb-20" aria-label="Loading details">
    <div className="relative left-1/2 -ml-[50vw] -mt-14 h-[22rem] w-screen animate-pulse bg-gradient-to-br from-white/[0.08] via-white/[0.035] to-white/[0.07] sm:-mt-[62px] sm:h-[28rem] lg:h-[31rem]" />
    <div className="relative z-10 mx-auto -mt-28 grid max-w-4xl grid-cols-[7rem_minmax(0,1fr)] items-end gap-4 px-2 sm:-mt-36 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-7 sm:px-4">
      <div className="aspect-[2/3] animate-pulse rounded-xl bg-white/10 sm:rounded-2xl" />
      <div className="space-y-3 pb-1 sm:pb-2"><div className="h-3 w-28 animate-pulse rounded bg-white/10" /><div className="h-8 w-4/5 animate-pulse rounded bg-white/10 sm:h-11" /><div className="h-6 w-3/5 animate-pulse rounded-full bg-white/[0.07]" /></div>
    </div>
    <div className="mx-auto mt-8 grid max-w-4xl gap-9 px-2 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10 sm:px-4">
      <div><div className="h-6 w-28 animate-pulse rounded bg-white/10" /><div className="mt-4 space-y-3">{["w-full", "w-11/12", "w-4/5", "w-3/5"].map((width) => <div key={width} className={`h-4 animate-pulse rounded bg-white/[0.07] ${width}`} />)}</div><div className="mt-9 h-6 w-20 animate-pulse rounded bg-white/10" /><div className="mt-4 flex gap-4 overflow-hidden">{Array.from({ length: 5 }, (_, index) => <div key={index} className="w-24 shrink-0 animate-pulse sm:w-28"><div className="aspect-square rounded-full bg-white/10" /><div className="mt-2 h-3 rounded bg-white/10" /><div className="mt-2 h-3 w-3/4 rounded bg-white/[0.07]" /></div>)}</div></div>
      <aside className="hidden rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:block"><div className="h-4 w-28 animate-pulse rounded bg-white/10" /><div className="mt-4 space-y-4">{Array.from({ length: 4 }, (_, index) => <div key={index}><div className="h-3 w-16 animate-pulse rounded bg-white/[0.07]" /><div className="mt-2 h-4 w-24 animate-pulse rounded bg-white/10" /></div>)}</div></aside>
    </div>
    <span className="sr-only">Loading {castTitle} details</span>
  </article>
);

export default DetailSkeleton;
