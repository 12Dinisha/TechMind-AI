import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DramaDetails(){
  const { name } = useParams();
  const [drama, setDrama] = useState(null);
  const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    axios.get(`${API}/dramas/${encodeURIComponent(name)}`)
      .then(r => setDrama(r.data))
      .catch(err => console.error(err));
  }, [name]);

  if(!drama) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow">
      <div className="flex gap-6">
        <img className="w-48 h-72 object-cover" src={drama.poster_path ? `https://image.tmdb.org/t/p/w300${drama.poster_path}` : "https://placehold.co/300x450"} alt={drama.name} />
        <div>
          <h1 className="text-2xl font-bold">{drama.name}</h1>
          <p className="text-gray-600 my-2">{drama.overview}</p>
          <p className="text-sm text-gray-500">⭐ {drama.vote_average} • {drama.first_air_date}</p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Episodes</h2>
        {!drama.episodes || drama.episodes.length === 0 ? (
          <p className="text-gray-500">No episode data available</p>
        ) : (
          <ul className="space-y-2">
            {drama.episodes.map((ep, idx) => (
              <li key={idx} className="p-2 border rounded flex justify-between">
                <span>Season {ep.season} • Ep {ep.episode} — {ep.name}</span>
                <a href={ep.link} target="_blank" rel="noreferrer" className="text-blue-600">TMDb</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
