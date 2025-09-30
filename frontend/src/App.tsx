// App.tsx
import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Simulation } from "./components/Simulation";
import { Game } from "./components/Game";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-5">
      <h1 className="text-4xl font-bold mb-4">Welcome to Plinko!</h1>
      <p className="text-lg mb-6 text-center max-w-xl">
        Plinko is a classic game of chance where balls drop through a field of
        pegs and land in slots at the bottom, each slot offering a different
        multiplier. Try your luck and see where your ball lands!
      </p>
      <button
        className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all"
        onClick={() => navigate("/game")}
      >
        Play Now
      </button>
     
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="simulation" element={<Simulation />} />
        <Route path="game" element={<Game />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
