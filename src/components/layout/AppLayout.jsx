import React from "react";
import { Outlet } from "react-router-dom";
import SearchNav from "./PrimaryNav";
import SearchDock from "./SearchDock";
import ScrollToTop from "./ScrollToTop";
const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,#242424_0%,#151515_36%,#090909_78%)] text-white">
        <ScrollToTop />

      <SearchNav />
      <main className="pb-24 sm:pb-28">
        <Outlet />
      </main>
      <SearchDock />
    </div>
  );
};

export default AppLayout;
