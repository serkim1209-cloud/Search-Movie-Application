type Movie = {
  id: number;
  title: string;
  release_date: string;
  overview: string;
  poster_path: string | null;
};

type MoviesResponse = {
  results: Movie[];
};
import getMovies from "@/app/lib/movies";
import MovieCard from "../movieCard/MovieCard";
import { Alert } from "antd";

export default async function MovieList() {
  let data: MoviesResponse;
  try {
    data = await getMovies();
  } catch (error) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full ">
        <Alert
          title="Произошла ошибка загрузки, попробуйте позже"
          type="error"
          showIcon
          closable={{ closeIcon: true, "aria-label": "close" }}
        />
      </div>
    );
  }
  return (
    <div className="grid md:grid-cols-2 grid-cols-1  justify-items-center items-center gap-4 w-[950px]">
      {data.results.slice(0, 6).map((movie) => (
        <MovieCard
          key={movie.id}
          poster={movie.poster_path}
          title={movie.title}
          date={movie.release_date}
          overview={movie.overview}
        />
      ))}
    </div>
  );
}
