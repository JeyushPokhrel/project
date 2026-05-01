import { useState } from "react";
import LawCard from "../components/LawCard/LawCard";
import { laws } from "../data/laws";

export default function LawExplorer() {
  const [selectedLaw, setSelectedLaw] = useState(null);

  return (
    <div className="min-h-screen ">
    

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-white text-3xl font-bold mb-8">
          Law Explorer
        </h1>

        {/* CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {laws.map((law) => (
            <LawCard
              key={law.id}
              law={law}
              onClick={() => setSelectedLaw(law)}
              
            />
          ))}
        </div>

        {/* DETAILS PANEL */}
        {selectedLaw && (
          <div className="mt-10 bg-[#1e1e1e] border border-[#333] p-6 rounded-xl">
            <h2 className="text-[#c2a878] text-2xl font-bold mb-4">
              {selectedLaw.title}
            </h2>

            <p className="text-gray-300 text-lg">
              {selectedLaw.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}