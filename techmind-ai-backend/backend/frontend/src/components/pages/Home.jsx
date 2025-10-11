import { useEffect, useState } from "react";
import axios from "axios";
import DramaCard from "../components/DramaCard";

export default function Home(){
  const [dramas, setDramas] = useState([]);
  const [q, setQ] = useState("");
  const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    axios.get(`${API}/dramas`).then(r => setDramas(r.data)).catch(console.error);
  }, []);

  const filtered = dramas.filter(d => d.name && d.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto mb-6">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search dramas..." className="w-full p-3 rounded border"/>
      </div>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(d => <DramaCard key={d.id || d.name} drama={d} />)}
      </div>
    </div>
  )
}
