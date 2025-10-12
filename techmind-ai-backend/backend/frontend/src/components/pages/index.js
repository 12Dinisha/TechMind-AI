import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [dramas, setDramas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchGenre, setSearchGenre] = useState("");
  const [searchYear, setSearchYear] = useState("");

  const API_URL = "http://localhost:8000"; // Change to your deployed FastAPI URL

  useEffect(() => {
    fetchDramas();
  }, []);

  const fetchDramas = async () => {
    try {
      const res = await axios.get(`${API_URL}/dramas`);
      setDramas(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDramas = dramas.filter((d) => {
    const matchName = searchName ? d.name.toLowerCase().includes(searchName.toLowerCase()) : true;
    const matchGenre = searchGenre ? d.genre.map(g => g.toLowerCase()).includes(searchGenre.toLowerCase()) : true;
    const matchYear = searchYear ? d.year === parseInt(searchYear) : true;
    return matchName && matchGenre && matchYear;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">C-Drama Library</h1>

      {/* Search Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <input
          type="text"
          placeholder="Search by Name"
          className="p-2 border rounded"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by Genre"
          className="p-2 border rounded"
          value={searchGenre}
          onChange={(e) => setSearchGenre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Filter by Year"
          className="p-2 border rounded"
          value={searchYear}
          onChange={(e) => setSearchYear(e.target.value)}
        />
      </div>

      {/* Dramas Grid */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredDramas.map((drama, idx) => (
            <div key={idx} className="bg-white shadow rounded p-4 flex flex-col">
              {drama.image ? (
                <img src={drama.image} alt={drama.name} className="rounded mb-4" />
              ) : (
                <div className="bg-gray-300 h-64 flex items-center justify-center mb-4">No Image</div>
              )}
              <h2 className="text-xl font-semibold mb-2">{drama.name}</h2>
              {drama.year && <p className="text-gray-600 mb-2">Year: {drama.year}</p>}
              {drama.genre.length > 0 && <p className="text-gray-600 mb-2">Genre: {drama.genre.join(", ")}</p>}
              <details className="mt-auto">
                <summary className="cursor-pointer font-semibold mb-2">Episodes ({drama.episodes.length})</summary>
                <ul className="list-disc pl-5 max-h-60 overflow-y-auto">
                  {drama.episodes.map((ep, i) => (
                    <li key={i}>
                      <a href={ep.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        S{ep.season}E{ep.episode}: {ep.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
