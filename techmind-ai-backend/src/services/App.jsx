import { useEffect, useState } from "react";
import { fetchMessage } from "./services/api";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const getMessage = async () => {
      const data = await fetchMessage();
      setMessage(data.message);
    };
    getMessage();
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-900 via-black to-gray-900 text-white font-sans">
      <h1 className="text-5xl font-bold mb-6 text-cyan-400">⚡ TechMind AI</h1>
      <p className="text-xl">{message}</p>
      <footer className="absolute bottom-6 text-gray-400 text-sm">
        Powered by FastAPI + React 🚀
      </footer>
    </div>
  );
}

export default App;
