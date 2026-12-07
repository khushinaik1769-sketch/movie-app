const API_KEY = "aed6a4d";

export async function fetchMovies(search = "avengers") {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
  );

  const data = await response.json();
  return data.Search || [];
}

export async function fetchMovieDetails(id) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );

  return await response.json();
}