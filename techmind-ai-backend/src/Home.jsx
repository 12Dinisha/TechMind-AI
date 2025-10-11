import { useEffect, useState } from "react";
import axios from "axios";
import DramaCard from "../components/DramaCard";

const Home = () => {
  const [dramas, setDramas] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/dramas")
      .then(res => setDramas(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 grid grid-cols-4 gap-6">
      {dramas.map(drama => <DramaCard key={drama.id || drama.name} drama={drama} />)}
    </div>
  );
};

export default Home;
