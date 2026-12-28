import React, { useEffect, useState } from "react";
import { FaHistory, FaTrash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { clearSearchHistory, readSearchHistory } from "../utils/searchHistory";

const History = () => {
  const { username = "guest" } = useParams();
  const navigate = useNavigate();
  const [entries, setEntries] = useState(readSearchHistory);
  const [confirmClear, setConfirmClear] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (!confirmClear) return undefined;
    if (secondsLeft === 0) {
      clearSearchHistory();
      setEntries([]);
      setConfirmClear(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setSecondsLeft((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [confirmClear, secondsLeft]);

  const openEntry = (entry) => {
    const type = entry.category === "All" ? "" : `?type=${entry.category}`;
    navigate(`/search/${username}/${encodeURIComponent(entry.term)}${type}`);
  };

  const clear = () => {
    clearSearchHistory();
    setEntries([]);
  };

  const cancelClear = () => setConfirmClear(false);

  return (
    <section className="mx-auto min-h-[calc(100vh-4rem)] max-w-4xl px-5 pb-8 pt-24 text-white sm:px-8 sm:pb-12 sm:pt-28">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-400">On this device</p>
          <h1 className="mt-1 text-3xl font-semibold">Search history</h1>
        </div>
        {entries.length > 0 && !confirmClear && <button type="button" onClick={() => { setSecondsLeft(5); setConfirmClear(true); }} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-gray-300 hover:bg-white/10"><FaTrash /> Clear</button>}
      </div>
      {confirmClear && <div className="mb-5 overflow-hidden rounded-2xl border border-red-400/20 bg-gradient-to-r from-red-950/40 to-white/[0.025] p-4 sm:flex sm:items-center sm:justify-between sm:gap-5"><div className="min-w-0"><p className="font-semibold text-white">Clear search history?</p><p className="mt-1 text-sm text-gray-400">History will clear automatically in {secondsLeft} seconds.</p><div className="mt-3 h-1 max-w-xs overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-red-500 transition-[width] duration-1000" style={{ width: `${(secondsLeft / 5) * 100}%` }} /></div></div><div className="mt-4 flex shrink-0 gap-2 sm:mt-0"><button type="button" onClick={cancelClear} className="rounded-full border border-white/10 px-3.5 py-2 text-sm text-gray-300 transition hover:bg-white/[0.06]">Cancel</button><button type="button" onClick={clear} className="rounded-full bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-500">Delete now</button></div></div>}
      {entries.length === 0 ? <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-gray-400"><FaHistory className="mx-auto mb-3 text-2xl" />Searches you make will appear here.</div> : (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
          {entries.map((entry) => <button key={`${entry.term}-${entry.category}`} type="button" onClick={() => openEntry(entry)} className="flex w-full items-center justify-between gap-4 border-b border-white/[0.07] px-4 py-4 text-left last:border-b-0 hover:bg-white/[0.05] sm:px-5">
            <span className="min-w-0"><span className="block truncate font-medium">{entry.term}</span><span className="mt-1 block text-xs text-gray-500">{new Date(entry.searchedAt).toLocaleString()}</span></span>
            <span className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">{entry.category === "Content" ? "Movies" : entry.category}</span>
          </button>)}
        </div>
      )}
    </section>
  );
};

export default History;
