import { useEffect, useState } from "react";
import { fetchDramas } from "./services/api";

function App() {
  const [dramas, setDramas] = useState([]);
  const [expanded, setExpanded] = useState({}); // track which drama is expanded

  useEffect(() => {
    fetchDramas().then(setDramas);
  }, []);

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-white">
      <h1 className="text-4xl font-bold mb-8 text-center">C-Dramas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dramas.map((d) => (
          <div
            key={d.id}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="relative group">
              <img
                src={
                  d.poster_path
                    ? `https://image.tmdb.org/t/p/w300${d.poster_path}`
                    : "https://placehold.co/300x450"
                }
                alt={d.name}
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
                <h2 className="text-lg font-semibold">{d.name}</h2>
                <p className="text-sm mt-1 line-clamp-3">{d.overview}</p>
                {d.episodes?.length > 0 && (
                  <button
                    className="mt-2 text-blue-400 hover:underline self-start"
                    onClick={() => toggleExpand(d.id)}
                  >
                    {expanded[d.id]
                      ? "Hide Episodes"
                      : `Show Episodes (${d.episodes.length})`}
                  </button>
                )}
              </div>
            </div>

            {expanded[d.id] && d.episodes?.length > 0 && (
              <ul className="p-4 max-h-64 overflow-y-auto border-t border-gray-700">
                {d.episodes.map((ep) => (
                  <li key={ep.link} className="text-sm mb-2">
                    <a
                      href={ep.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      S{ep.season}E{ep.episode}: {ep.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
