import React, { useState } from "react";
import {
  faScaleBalanced,
  faGavel,
  faBook,
  faShieldHalved,
  faLandmark,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const documentsData = [
  {
    id: 1,
    title: "Civil Law",
    icon: faBook,
    short:
      "Rules related to property, contracts, family matters, and disputes.",
    details: [
      "Property ownership and transfer",
      "Marriage and divorce laws",
      "Contract agreements",
      "Compensation and damages",
      "Inheritance laws",
    ],
  },

  {
    id: 2,
    title: "Criminal Law",
    icon: faGavel,
    short:
      "Laws defining crimes, punishments, imprisonment, and public safety.",
    details: [
      "Murder and homicide",
      "Theft and robbery",
      "Cyber crime",
      "Fraud and corruption",
      "Punishments and sentencing",
    ],
  },

  {
    id: 3,
    title: "Constitution",
    icon: faLandmark,
    short:
      "Fundamental rights, government structure, and constitutional duties.",
    details: [
      "Fundamental rights",
      "Citizenship",
      "Government powers",
      "Parliament structure",
      "Judicial independence",
    ],
  },

  {
    id: 4,
    title: "Evidence Act",
    icon: faShieldHalved,
    short:
      "Rules regarding admissibility and handling of evidence in court.",
    details: [
      "Witness testimony",
      "Document verification",
      "Digital evidence",
      "Court procedures",
      "Proof and burden",
    ],
  },
];

const DocumentsPage = () => {
  const [selectedLaw, setSelectedLaw] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      {/* HEADER */}

      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <FontAwesomeIcon
            icon={faScaleBalanced}
            className="text-[#c2a878] text-4xl"
          />

          <h1 className="text-4xl font-bold text-[#c2a878]">
            Legal Documents
          </h1>
        </div>

        <p className="text-gray-400 max-w-2xl mx-auto">
          Browse Nepalese legal categories and explore important sections,
          acts, constitutional provisions, and criminal laws.
        </p>
      </div>

      {/* CARD VIEW */}

      {!selectedLaw && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {documentsData.map((law) => (
            <div
              key={law.id}
              onClick={() => setSelectedLaw(law)}
              className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-6 cursor-pointer hover:border-[#c2a878] transition duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <FontAwesomeIcon
                  icon={law.icon}
                  className="text-[#c2a878] text-3xl"
                />

                <h2 className="text-2xl font-semibold text-[#c2a878]">
                  {law.title}
                </h2>
              </div>

              <p className="text-gray-400 leading-7">{law.short}</p>

              <button className="mt-6 bg-[#c2a878] text-black px-5 py-2 rounded-lg font-semibold hover:opacity-90">
                Explore
              </button>
            </div>
          ))}
        </div>
      )}

      {/* DETAILS VIEW */}

      {selectedLaw && (
        <div className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-8">
          <button
            onClick={() => setSelectedLaw(null)}
            className="mb-8 bg-[#c2a878] text-black px-5 py-2 rounded-lg font-semibold"
          >
            ← Back
          </button>

          <div className="flex items-center gap-4 mb-6">
            <FontAwesomeIcon
              icon={selectedLaw.icon}
              className="text-[#c2a878] text-4xl"
            />

            <h2 className="text-4xl font-bold text-[#c2a878]">
              {selectedLaw.title}
            </h2>
          </div>

          <p className="text-gray-400 mb-8 text-lg leading-8">
            {selectedLaw.short}
          </p>

          <div className="space-y-5">
            {selectedLaw.details.map((item, index) => (
              <div
                key={index}
                className="bg-black border border-[#2a2a2a] rounded-xl p-5"
              >
                <h3 className="text-[#c2a878] text-xl font-semibold mb-2">
                  Section {index + 1}
                </h3>

                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentsPage;