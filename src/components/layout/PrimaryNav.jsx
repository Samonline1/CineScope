import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaHeart, FaHistory } from "react-icons/fa";
import { HiUserCircle } from "react-icons/hi2";
import { RiClapperboardAiFill } from "react-icons/ri";

const SearchNav = () => {
  const navigate = useNavigate();
  const { username } = useParams();
  const activeUsername = username || "guest";
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let previousY = window.scrollY;
    let lastToggleY = window.scrollY;
    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - previousY;
      if (nextY < 32) {
        setVisible(true);
        lastToggleY = nextY;
      } else if (delta > 0 && nextY - lastToggleY > 10) {
        setVisible(false);
        lastToggleY = nextY;
      } else if (delta < 0 && lastToggleY - nextY > 10) {
        setVisible(true);
        lastToggleY = nextY;
      }
      previousY = nextY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${visible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/75 via-[#090909]/35 to-[#090909]/0 backdrop-blur-sm [mask-image:linear-gradient(to_bottom,black_0%,black_34%,transparent_100%)]" />
      <div className="relative mx-auto flex h-14 w-full max-w-[1500px] items-center gap-3 px-4 sm:h-[62px] sm:gap-6 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigate("/")} className="pointer-events-auto flex shrink-0 items-center gap-1.5 text-red-500" aria-label="CineScope discover">
          <RiClapperboardAiFill className="text-2xl sm:text-[1.75rem]" />
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 sm:block">CineScope</span>
        </button>

        <div className="min-w-0 flex-1" />

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => navigate(`/history/${activeUsername}`)} className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition hover:bg-white/10 hover:text-white" aria-label="Search history"><FaHistory className="text-sm" /></button>
          <button type="button" onClick={() => navigate(`/favorites/${activeUsername}`)}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition hover:bg-white/10 hover:text-red-400" aria-label="Collections"><FaHeart className="text-sm" />
          </button>
          <button type="button" onClick={() => navigate(`/profile/${activeUsername}`)} className="pointer-events-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-300 transition hover:bg-white/10 hover:text-white sm:h-9 sm:w-9" aria-label="Profile"><HiUserCircle className="h-[1.35rem] w-[1.35rem] sm:h-6 sm:w-6" aria-hidden="true" /></button>
        </div>
      </div>
    </header>
  );
};

export default SearchNav;
