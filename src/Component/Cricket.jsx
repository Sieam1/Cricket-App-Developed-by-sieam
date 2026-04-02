import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [fors, setFors] = useState(0);
  const [noBalls, setNoBalls] = useState(0);
  const [singles, setSingles] = useState(0);
  const [wides, setWides] = useState(0);
  const [overs, setOvers] = useState(0);

  const handleSingle = () => { setRuns(runs + 1); setSingles(singles + 1); };
  const handleWideBall = () => { setRuns(runs + 1); setWides(wides + 1); };
  const handleNoBall = () => { setRuns(runs + 1); setNoBalls(noBalls + 1); };
  const handleFor = () => { setRuns(runs + 4); setFors(fors + 1); };
  const handleOver = () => { setOvers(overs + 1); };
  const handleClear = () => { setRuns(0); setFors(0); setNoBalls(0); setSingles(0); setWides(0); setOvers(0); };

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-slate-900 shadow-2xl text-white font-sans mt-10">
      
      {/* Header */}
      <h3 className="text-xs text-white text-center mb-1">Developed by SIEAM</h3>
      <h1 className="text-3xl font-extrabold text-emerald-400 text-center mb-6">Khela Hobe 🏏</h1>

      {/* Score Board */}
      <div className="bg-gray-100 text-slate-900 rounded-xl p-5 mb-4 shadow-lg text-center">
        <h2 className="text-3xl font-bold">{runs} Runs</h2>
        <p className="font-semibold mt-1">Overs: {overs}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-200 text-slate-900 p-3 rounded-lg text-center font-medium">Singles: {singles}</div>
        <div className="bg-gray-200 text-slate-900 p-3 rounded-lg text-center font-medium">Wide: {wides}</div>
        <div className="bg-gray-200 text-slate-900 p-3 rounded-lg text-center font-medium">Four: {fors}</div>
        <div className="bg-gray-200 text-slate-900 p-3 rounded-lg text-center font-medium">No Ball: {noBalls}</div>
      </div>

      {/* Score milestone */}
      {runs >= 50 && (
        <h2 className="text-amber-400 text-center font-bold mb-4 text-lg animate-pulse">
          🔥 Team Score 50+ 🔥
        </h2>
      )}

      {/* Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <button className="btn bg-emerald-500 hover:bg-emerald-600 text-white" onClick={handleSingle}>Single</button>
        <button className="btn bg-emerald-500 hover:bg-emerald-600 text-white" onClick={handleWideBall}>Wide</button>
        <button className="btn bg-emerald-500 hover:bg-emerald-600 text-white" onClick={handleNoBall}>No Ball</button>
        <button className="btn bg-emerald-500 hover:bg-emerald-600 text-white" onClick={handleFor}>Four</button>
        <button className="btn bg-blue-500 hover:bg-blue-600 text-white col-span-2 sm:col-span-1" onClick={handleOver}>Over</button>
      </div>

      {/* Reset */}
      <button className="mb-2 btn bg-red-500 hover:bg-red-600 w-full mt-4 text-white" onClick={handleClear}>
        Reset Match
      </button>

    </div>
  );
}