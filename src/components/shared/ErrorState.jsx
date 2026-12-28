import React from "react";
import { FaArrowLeft, FaExclamationTriangle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ErrorState = ({ title = "Something went wrong", message = "We couldn’t load this page right now. Please try again.", compact = false }) => {
  const navigate = useNavigate();
  return <section className={`flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-white/[0.015] px-5 text-center ${compact ? "py-8" : "min-h-[55vh] py-14"}`}>
    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-300"><FaExclamationTriangle /></span>
    <h1 className="text-xl font-semibold text-white sm:text-2xl">{title}</h1>
    <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">{message}</p>
    <button type="button" onClick={() => navigate("/")} className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"><FaArrowLeft className="text-xs" />Go home</button>
  </section>;
};

export default ErrorState;
