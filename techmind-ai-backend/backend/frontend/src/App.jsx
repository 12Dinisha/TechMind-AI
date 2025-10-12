import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://miniature-adventure-jv675jggqpv25544-8000.app.github.dev/dramas";

function App() {
  const [dramas, setDramas] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get(API_URL)
      .then(res => setDramas(res.data))
      .catch(err => console.error("Error fetching dramas:", err));
  }, []);

  const filtered = dramas.filter(d =>
    d.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-pink-400">🎬 RUFILL - My C-Drama World</h1>
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search dramas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 w-80 rounded-lg text-black"
        />
      </div>

      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((drama) => (
          <div
            key={drama.id}
            className="bg-gray-800 rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
          >
            <img
              src={
                drama.poster_path
                  ? `https://image.tmdb.org/t/p/w500${drama.poster_path}`
                  : "https://placehold.co/300x450"
              }
              alt={drama.name}
              className="rounded-t-lg w-full h-[350px] object-cover"
            />
            <div className="p-3">
              <h2 className="font-semibold text-lg truncate">{drama.name}</h2>
              <p className="text-sm text-gray-400 mb-2">{drama.first_air_date}</p>
              <p className="text-xs text-gray-300 line-clamp-3">{drama.overview}</p>
              <a
                href={drama.episodes?.[0]?.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block bg-pink-500 text-white text-sm px-3 py-1 rounded hover:bg-pink-600"
              >
                Watch Episodes
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 mt-10">No dramas found 😢</p>
      )}
    </div>
  );
}

export default App;
