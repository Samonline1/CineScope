import React from "react";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { deleteFav } from "../../redux/featureSlice";
import MediaImage from "../shared/MediaImage";

const Favorite = () => {
  const { username } = useParams();
  const users = useSelector((state) => state.note.users);
  const currentUser = useSelector((state) => state.note.currentUser);
  const activeUsername = currentUser?.username || username;
  const favorites = users.find((user) => user.username === activeUsername)?.favorites || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const removeFavorite = (favorite) => {
    dispatch(deleteFav({ username: activeUsername, favId: favorite.id }));
    toast.info(`Removed ${favorite.name} from favorites`, { autoClose: 1200 });
  };

  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-5 pb-8 pt-24 text-white sm:px-8 sm:pb-12 sm:pt-28">
      <ToastContainer position="top-right" />
      <header className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-400">Your saved titles</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Favorites</h1>
          <p className="mt-2 text-sm text-gray-400">{favorites.length} {favorites.length === 1 ? "title" : "titles"} saved</p>
        </div>
        <button type="button" onClick={() => navigate("/")} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-red-500/50 hover:bg-white/[0.05]">Explore titles</button>
      </header>

      {favorites.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
          {favorites.map((favorite) => (
            <article key={favorite.id} className="group relative min-w-0">
              <button type="button" onClick={() => navigate(`/details/${activeUsername}/${favorite.id}`)} className="block w-full text-left" aria-label={`Open ${favorite.name}`}>
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-200 group-hover:-translate-y-1 group-hover:border-red-500/70 group-hover:shadow-xl group-hover:shadow-red-950/25">
                  <MediaImage src={favorite.img} alt={favorite.name} className="h-full w-full" imageClassName="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]" />
                  {favorite.rating && favorite.rating !== "N/A" && <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-xs font-semibold"><FaStar className="text-amber-300" />{favorite.rating}</span>}
                </div>
                <h2 className="mt-2.5 truncate font-semibold">{favorite.name}</h2>
                <p className="mt-1 truncate text-xs text-gray-400 sm:text-sm">{favorite.year ? new Date(favorite.year).getFullYear() : "Year unknown"}{favorite.genres ? ` · ${favorite.genres}` : ""}</p>
              </button>
              <button type="button" onClick={() => removeFavorite(favorite)} aria-label={`Remove ${favorite.name} from favorites`} className="absolute bottom-12 right-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-red-400 backdrop-blur transition hover:scale-105 hover:bg-red-600 hover:text-white"><FaHeart /></button>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.025] px-5 text-center">
          <FaRegHeart className="text-3xl text-gray-500" />
          <h2 className="mt-4 text-xl font-semibold">No favorites yet</h2>
          <p className="mt-2 max-w-sm text-sm text-gray-400">Save a TV show from search results and it will be ready to find here.</p>
          <button type="button" onClick={() => navigate("/")} className="mt-5 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold hover:bg-red-500">Find something to watch</button>
        </div>
      )}
    </main>
  );
};

export default Favorite;
