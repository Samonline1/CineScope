const STORAGE_KEY = "cinescope:search-history";

export const readSearchHistory = () => {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value)
      ? value.filter((entry) => ["All", "Content", "Actors"].includes(entry.category))
      : [];
  } catch {
    return [];
  }
};

export const saveSearchHistory = (term, category = "All") => {
  if (typeof window === "undefined" || !term.trim()) return;
  const normalizedTerm = term.trim();
  const history = readSearchHistory().filter(
    (entry) => !(entry.term.toLowerCase() === normalizedTerm.toLowerCase() && entry.category === category),
  );
  history.unshift({ term: normalizedTerm, category, searchedAt: Date.now() });
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 50)));
};

export const clearSearchHistory = () => {
  if (typeof window !== "undefined") window.localStorage.removeItem(STORAGE_KEY);
};
