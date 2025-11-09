import axios from "axios";

const API_KEY = "c956a23819f8249846399bab4ad48199";
const BASE_URL = "https://api.themoviedb.org/3";

export const getMovies = async (sortBy = "popularity.desc") => {
  const res = await axios.get(`${BASE_URL}/discover/movie`, {
    params: { api_key: API_KEY, sort_by: sortBy, language: "en-US" },
  });
  return res.data.results;
};

export const getMovieDetails = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}`, {
    params: { api_key: API_KEY, language: "en-US" },
  });
  return res.data;
};
