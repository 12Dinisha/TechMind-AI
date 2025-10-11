const EpisodeList = ({ episodes }) => (
  <div className="mt-4">
    {episodes.map((ep, index) => (
      <div key={index} className="flex justify-between p-3 border-b hover:bg-gray-100">
        <span>Season {ep.season}, Ep {ep.episode}: {ep.name}</span>
        <a href={ep.link} target="_blank" className="text-blue-500">Watch</a>
      </div>
    ))}
  </div>
);

export default EpisodeList;
