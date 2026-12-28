import React from "react";
import MovieDetails from "../components/details/ShowDetails";
import Actor from "../components/details/PersonDetails";

const Details = ({ kind }) => {
  if (kind === "actor") return <Actor />;
  return <MovieDetails />;
};

export default Details;
