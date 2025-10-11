import { Link } from "react-router-dom";

export default function DramaCard({ drama }){
  const poster = drama.poster_path ? `https://image.tmdb.org/t/p/w300${drama.poster_path}` : "https://placehold.co/300x450";
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <img className="w-full h-64 object-cover" src={poster} alt={drama.name} />
      <div className="p-3">
        <h3 className="font-semibold">{drama.name}</h3>
        <p className="text-sm text-gray-600">⭐ {drama.vote_average || "N/A"} • {drama.first_air_date || "N/A"}</p>
        <Link className="text-blue-600 mt-2 inline-block" to={`/drama/${encodeURIComponent(drama.name)}`}>View Episodes</Link>
      </div>
    </div>
  )
}
