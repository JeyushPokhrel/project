import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScaleBalanced } from "@fortawesome/free-solid-svg-icons";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#121212]">
     

      <div className="flex flex-col justify-center items-center h-[80vh] text-center px-4">
        <FontAwesomeIcon
          icon={faScaleBalanced}
          className="text-[#c2a878] text-7xl mb-6"
        />

        <h1 className="text-5xl font-bold text-white mb-6">
          AI Legal Assistant
        </h1>

        <p className="text-gray-300 text-xl max-w-2xl mb-8">
          Search constitutional, criminal, civil and evidence laws
          instantly using AI-powered legal retrieval.
        </p>

        <button
          onClick={() => navigate("/chatbot")}
          className="bg-[#c2a878] hover:bg-[#a88f63] text-black px-8 py-4 rounded-lg font-bold text-lg transition"
        >
          Start Chat
        </button>
      </div>
    </div>
  );
}