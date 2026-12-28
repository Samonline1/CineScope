import React from "react";
import { FaClock, FaHeart, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { HiUserCircle } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { logoutUser } from "../../redux/featureSlice";
import { readSearchHistory } from "../../utils/searchHistory";
import ErrorState from "../shared/ErrorState";

const Profile = () => {
  const { username } = useParams();
  const users = useSelector((state) => state.note.users);
  const currentUser = useSelector((state) => state.note.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const profile = users.find((user) => user.username === (currentUser?.username || username));
  const historyCount = readSearchHistory().length;

  const logout = () => {
    dispatch(logoutUser());
    navigate("/", { replace: true });
  };

  if (!profile) return <main className="mx-auto max-w-4xl px-5 pb-16 pt-24 sm:pt-28"><ErrorState title="Profile unavailable" message="We couldn’t find this profile. Return home to continue browsing." /></main>;

  return (
    <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-4xl px-5 pb-18 pt-24 text-white sm:px-8 sm:pb-12 sm:pt-28">
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
        <div className="h-24 bg-gradient-to-r from-red-950/80 via-[#242424] to-[#141414] sm:h-32" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-11 flex items-end gap-4 sm:-mt-14 sm:gap-5">
            <HiUserCircle className="h-20 w-20 rounded-full bg-[#171717] text-gray-300 ring-4 ring-[#171717] sm:h-28 sm:w-28" aria-hidden="true" />
            <div className="min-w-0 pb-1">
              <h1 className="truncate text-2xl font-bold sm:text-3xl">{profile.name || profile.username}</h1>
              <p className="mt-1 truncate text-sm text-gray-400">@{profile.username}</p>
            </div>
          </div>

          <dl className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4"><dt className="text-xs text-gray-500">Email</dt><dd className="mt-1 break-all text-sm text-gray-200">{profile.email || "Not provided"}</dd></div>
            <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4"><dt className="text-xs text-gray-500">Account</dt><dd className="mt-1 text-sm text-gray-200">CineScope member</dd></div>
          </dl>
        </div>
      </section>

      <section className="mt-7 grid gap-3 sm:grid-cols-3">
        <button type="button" onClick={() => navigate(`/favorites/${profile.username}`)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 text-left transition hover:border-red-500/40 hover:bg-white/[0.05]"><FaHeart className="text-red-400" /><span><span className="block font-medium">Favorites</span><span className="text-xs text-gray-500">Your saved shows</span></span></button>
        <button type="button" onClick={() => navigate(`/history/${profile.username}`)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 text-left transition hover:border-red-500/40 hover:bg-white/[0.05]"><FaClock className="text-gray-300" /><span><span className="block font-medium">Search history</span><span className="text-xs text-gray-500">{historyCount} searches on this device</span></span></button>
        <button type="button" onClick={() => navigate("/")} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 text-left transition hover:border-red-500/40 hover:bg-white/[0.05]"><FaSearch className="text-gray-300" /><span><span className="block font-medium">Discover</span><span className="text-xs text-gray-500">Search shows and actors</span></span></button>
      </section>

      <button type="button" onClick={logout} className="mt-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10"><FaSignOutAlt /> Sign out</button>
    </main>
  );
};

export default Profile;
