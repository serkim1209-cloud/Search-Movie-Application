import MovieList from "./components/movieList/movieLIst";
import { Suspense } from "react";
import Loading from "./components/spin/spin";
import Network from "./components/networkStatus/NetworkStatus";
export default function Home() {
  return (
    <div>
      <Suspense fallback={<Loading />}>
      <Network/>
        <MovieList />
      </Suspense>
    </div>
  );
}
