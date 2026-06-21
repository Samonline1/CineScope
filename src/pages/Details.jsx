import React from "react";
import MovieDetails from "../components/MovieDetails";
import Anime from "../components/Anime";
import Actor from "../components/Actor";

const Details = ({ kind }) => {
  if (kind === "anime") return <Anime />;
  if (kind === "actor") return <Actor />;
  return <MovieDetails />;
};

export default Details;
