import React from "react";
import { FaHistory } from "react-icons/fa";

const RecentSearches = ({ entries, onOpen }) => {
  if (!entries.length) return null;
  return <section className="mb-5 w-full"><div className="w-full rounded-2xl border border-white/[0.08] bg-black/20 p-3"><div className="mb-2 flex items-center gap-2"><FaHistory className="text-xs text-red-300" /><h2 className="text-xs font-semibold text-gray-300">Recent searches</h2></div><div className="flex w-full gap-2 overflow-x-auto">{entries.map((entry) => <button key={`${entry.term}-${entry.category}`} type="button" onClick={() => onOpen(entry)} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-gray-300 transition hover:border-red-400/30 hover:bg-white/[0.07] hover:text-white"><span className="max-w-36 truncate">{entry.term}</span><span className="text-[9px] uppercase tracking-wide text-gray-500">{entry.category === "Content" ? "Movies" : entry.category}</span></button>)}</div></div></section>;
};

export default RecentSearches;
