import { Link } from "react-router-dom";

const DramaCard = ({ drama }) => (
  <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white hover:shadow-xl transition-shadow">
    <img
      className="w-full h-64 object-cover"
      src={drama.poster_path ? `https://image.tmdb.org/t/p/w500${drama.poster_path}` : "/placeholder.png"}
      alt={drama.name}
    />
    <div className="px-6 py-4">
      <div className="font-bold text-xl mb-2">{drama.name}</div>
      <p className="text-gray-700 text-base">Rating: {drama.vote_average || "N/A"}</p>
      <Link to={`/drama/${encodeURIComponent(drama.name)}`} className="text-blue-500 mt-2 inline-block">View Episodes</Link>
    </div>
  </div>
);

export default DramaCard;
