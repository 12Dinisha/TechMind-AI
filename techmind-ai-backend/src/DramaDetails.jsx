import { useParams } from "react-router-dom";
import EpisodeList from "../components/EpisodeList";
import dramasData from "../data/curated_dramas.json";

const DramaDetails = () => {
  const { name } = useParams();
  const drama = dramasData.find(d => d.name === decodeURIComponent(name));

  if (!drama) return <p className="p-6">Drama not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{drama.name}</h1>
      <p className="mb-4">{drama.overview}</p>
      <EpisodeList episodes={drama.episodes} />
    </div>
  );
};

export default DramaDetails;
