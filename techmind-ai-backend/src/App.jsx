import { useEffect, useState } from "react";
import { fetchDramas } from "./api";
import "./index.css";

function App() {
  const [dramas, setDramas] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const DRAMAS_PER_PAGE = 6;

  useEffect(() => {
    const loadDramas = async () => {
      const data = await fetchDramas();
      setDramas(data);
    };
    loadDramas();
  }, []);

  const filtered = dramas.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.ceil(filtered.length / DRAMAS_PER_PAGE);
  const pagedDramas = filtered.slice((page-1)*DRAMAS_PER_PAGE, page*DRAMAS_PER_PAGE);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">🎬 RUFILL - My C-Drama World</h1>
      <input
        type="text"
        placeholder="Search dramas..."
        className="border p-2 mb-6 w-full max-w-md mx-auto block rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {pagedDramas.map((drama) => (
          <div key={drama.id || drama.name} className="bg-white p-4 rounded shadow">
            <img
              src={drama.poster_path ? `https://image.tmdb.org/t/p/w300${drama.poster_path}` : "https://placehold.co/300x450"}
              alt={drama.name}
              className="rounded mb-2 w-full"
            />
            <h2 className="font-bold text-lg">{drama.name}</h2>
            <p className="text-sm text-gray-600">{drama.first_air_date}</p>
            <details className="mt-2">
              <summary className="cursor-pointer">📖 Details & Episodes</summary>
              <p className="text-sm mt-1">{drama.overview}</p>
              {drama.episodes && drama.episodes.length > 0 && (
                <ul className="mt-2 list-disc list-inside">
                  {drama.episodes.map(ep => (
                    <li key={`${ep.season}-${ep.episode}`}>
                      <a href={ep.link} target="_blank" rel="noopener noreferrer">
                        S{ep.season}E{ep.episode} - {ep.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </details>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 items-center space-x-4">
        <button
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage(page-1)}
        >
          ⬅ Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          disabled={page === totalPages}
          onClick={() => setPage(page+1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default App;
