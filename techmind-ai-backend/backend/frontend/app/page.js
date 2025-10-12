"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";

export default function Home() {
  const [dramas, setDramas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const API_URL = "http://localhost:8000/dramas";

  const loadDramas = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      const res = await axios.get(API_URL, {
        params: { skip: page * 20, limit: 20 },
      });
      const newDramas = res.data;
      setDramas((prev) => [...prev, ...newDramas]);
      if (newDramas.length < 20) setHasMore(false);
      setPage((prev) => prev + 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  useEffect(() => {
    loadDramas();
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 50 >=
        document.documentElement.scrollHeight
      ) {
        loadDramas();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadDramas]);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6 text-center text-purple-700">
        C-Drama Universe
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dramas.map((drama, idx) => (
          <div key={idx} className="bg-white shadow rounded p-4 flex flex-col">
            {drama.image ? (
              <img
                src={drama.image}
                alt={drama.name}
                className="rounded mb-4 h-64 object-cover"
              />
            ) : (
              <div className="bg-gray-300 h-64 flex items-center justify-center mb-4">
                No Image
              </div>
            )}
            <h2 className="text-xl font-semibold mb-2">{drama.name}</h2>
            {drama.year && <p className="text-gray-600 mb-2">Year: {drama.year}</p>}
            {drama.genre.length > 0 && (
              <p className="text-gray-600 mb-2">Genre: {drama.genre.join(", ")}</p>
            )}
            <details className="mt-auto">
              <summary className="cursor-pointer font-semibold mb-2">
                Episodes ({drama.episodes.length})
              </summary>
              <ul className="list-disc pl-5 max-h-60 overflow-y-auto">
                {drama.episodes.map((ep, i) => (
                  <li key={i}>
                    <a
                      href={ep.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      S{ep.season}E{ep.episode}: {ep.name}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </div>

      {loading && <p className="text-center mt-6">Loading more dramas...</p>}
      {!hasMore && <p className="text-center mt-6">All dramas loaded!</p>}
    </div>
  );
}
