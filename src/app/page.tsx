"use client";

import { useState, useRef } from "react";

interface PetData {
  name: string;
  type: string;
  breed: string;
  age: string;
  personality: string[];
  skills: string[];
  medicalNotes: string;
  bio: string;
  instagram: string;
  location: string;
  ownerName: string;
  contactEmail: string;
  photoUrl: string;
}

type TemplateType = "adoption" | "petsitter" | "influencer";

const personalityOptions = [
  "Friendly", "Playful", "Calm", "Energetic", "Loyal",
  "Smart", "Curious", "Gentle", "Protective", "Affectionate",
  "Funny", "Brave", "Shy", "Social", "Independent"
];

const skillOptions = [
  "Sit", "Stay", "Fetch", "High Five", "Roll Over",
  "Play Dead", "Speak", "Shake Hands", "Walk on Leash",
  "Potty Trained", "Crate Trained", "Good with Kids",
  "Good with Other Pets", "No Barking", "Trick Dog"
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TemplateType>("adoption");
  const [isPrinting, setIsPrinting] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  
  const [petData, setPetData] = useState<PetData>({
    name: "",
    type: "Dog",
    breed: "",
    age: "",
    personality: [],
    skills: [],
    medicalNotes: "",
    bio: "",
    instagram: "",
    location: "",
    ownerName: "",
    contactEmail: "",
    photoUrl: ""
  });

  const updateField = (field: keyof PetData, value: string | string[]) => {
    setPetData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: "personality" | "skills", item: string) => {
    setPetData(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField("photoUrl", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const exportPDF = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  const shareProfile = () => {
    const data = btoa(JSON.stringify({ ...petData, template: activeTab }));
    const url = `${window.location.origin}?profile=${data}`;
    navigator.clipboard.writeText(url);
    alert("Shareable link copied to clipboard!");
  };

  const PawIcon = () => (
    <svg className="w-5 h-5 inline-block" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5.5 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm11 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm8 8c-2 0-4-2-4-4s2-4 4-4 4 2 4 4-2 4-4 4zm-13 6c-3 0-5 3-5 7 0 4 2.5 7 5 7s5-3 5-7c0-4-2-7-5-7zm-6 0c-3 0-5 3-5 7 0 4 2.5 7 5 7s5-3 5-7c0-4-2-7-5-7z"/>
    </svg>
  );

  return (
    <div className="min-h-screen paw-pattern py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <PawIcon />
            <h1 className="text-4xl font-extrabold text-pink-500">PetResume</h1>
            <PawIcon />
          </div>
          <p className="text-gray-600 text-lg">Create the perfect profile for your furry friend! 🐾</p>
        </header>

        {/* Template Tabs */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap no-print">
          {[
            { id: "adoption", label: "🐕 Adoption Profile", color: "bg-pink-400" },
            { id: "petsitter", label: "🏠 Pet-Sitter Profile", color: "bg-blue-400" },
            { id: "influencer", label: "📸 Influencer Bio", color: "bg-purple-400" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TemplateType)}
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              style={{ backgroundColor: activeTab === tab.id ? "#FFB6C1" : undefined }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section - Hidden when printing */}
          <div className="template-card p-6 no-print">
            <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
              <PawIcon /> Pet Details
            </h2>

            <div className="space-y-4">
              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Pet Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="input-field w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-100 file:text-pink-600 hover:file:bg-pink-200"
                />
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Name *</label>
                  <input
                    type="text"
                    value={petData.name}
                    onChange={e => updateField("name", e.target.value)}
                    placeholder="e.g., Bella"
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Pet Type</label>
                  <select
                    value={petData.type}
                    onChange={e => updateField("type", e.target.value)}
                    className="input-field w-full"
                  >
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Breed</label>
                  <input
                    type="text"
                    value={petData.breed}
                    onChange={e => updateField("breed", e.target.value)}
                    placeholder="e.g., Golden Retriever"
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Age</label>
                  <input
                    type="text"
                    value={petData.age}
                    onChange={e => updateField("age", e.target.value)}
                    placeholder="e.g., 2 years"
                    className="input-field w-full"
                  />
                </div>
              </div>

              {/* Personality Traits */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Personality Traits</label>
                <div className="flex flex-wrap gap-2">
                  {personalityOptions.map(trait => (
                    <button
                      key={trait}
                      onClick={() => toggleArrayItem("personality", trait)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                        petData.personality.includes(trait)
                          ? "bg-pink-400 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-pink-100"
                      }`}
                    >
                      {trait}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Special Skills</label>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleArrayItem("skills", skill)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                        petData.skills.includes(skill)
                          ? "bg-blue-400 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-blue-100"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Bio / Description</label>
                <textarea
                  value={petData.bio}
                  onChange={e => updateField("bio", e.target.value)}
                  placeholder="Tell us about your pet..."
                  rows={3}
                  className="input-field w-full resize-none"
                />
              </div>

              {/* Template-specific fields */}
              {activeTab === "influencer" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Instagram Handle</label>
                  <input
                    type="text"
                    value={petData.instagram}
                    onChange={e => updateField("instagram", e.target.value)}
                    placeholder="@yourpet"
                    className="input-field w-full"
                  />
                </div>
              )}

              {(activeTab === "adoption" || activeTab === "petsitter") && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Location</label>
                    <input
                      type="text"
                      value={petData.location}
                      onChange={e => updateField("location", e.target.value)}
                      placeholder="e.g., New York, NY"
                      className="input-field w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Medical Notes</label>
                    <textarea
                      value={petData.medicalNotes}
                      onChange={e => updateField("medicalNotes", e.target.value)}
                      placeholder="Vaccinations, medications, special needs..."
                      rows={2}
                      className="input-field w-full resize-none"
                    />
                  </div>
                </>
              )}

              {/* Owner Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Owner Name</label>
                  <input
                    type="text"
                    value={petData.ownerName}
                    onChange={e => updateField("ownerName", e.target.value)}
                    placeholder="Your name"
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Contact Email</label>
                  <input
                    type="email"
                    value={petData.contactEmail}
                    onChange={e => updateField("contactEmail", e.target.value)}
                    placeholder="email@example.com"
                    className="input-field w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div>
            <div className="flex justify-between items-center mb-4 no-print">
              <h2 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
                <PawIcon /> Preview
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={shareProfile}
                  className="px-4 py-2 bg-blue-400 text-white rounded-full font-semibold hover:bg-blue-500 transition-all"
                >
                  🔗 Share
                </button>
                <button
                  onClick={exportPDF}
                  disabled={isPrinting}
                  className="btn-primary disabled:opacity-50"
                >
                  {isPrinting ? "⏳ Printing..." : "📄 Export PDF"}
                </button>
              </div>
            </div>

            {/* Resume Preview */}
            <div
              ref={resumeRef}
              className={`template-card p-8 min-h-[600px] ${
                activeTab === "adoption" ? "bg-gradient-to-br from-pink-50 to-pink-100" :
                activeTab === "petsitter" ? "bg-gradient-to-br from-blue-50 to-blue-100" :
                "bg-gradient-to-br from-purple-50 to-purple-100"
              }`}
            >
              {/* Template Header */}
              <div className="text-center mb-6">
                {activeTab === "adoption" && (
                  <>
                    <div className="text-4xl mb-2">🏠</div>
                    <h3 className="text-xl font-bold text-pink-600">Adoption Profile</h3>
                    <p className="text-sm text-gray-500">Looking for a forever home</p>
                  </>
                )}
                {activeTab === "petsitter" && (
                  <>
                    <div className="text-4xl mb-2">🐾</div>
                    <h3 className="text-xl font-bold text-blue-600">Pet-Sitter Profile</h3>
                    <p className="text-sm text-gray-500">Care instructions & info</p>
                  </>
                )}
                {activeTab === "influencer" && (
                  <>
                    <div className="text-4xl mb-2">📸</div>
                    <h3 className="text-xl font-bold text-purple-600">Pet Influencer Bio</h3>
                    <p className="text-sm text-gray-500">Social media star profile</p>
                  </>
                )}
              </div>

              {/* Photo */}
              {petData.photoUrl && (
                <div className="flex justify-center mb-6">
                  <img
                    src={petData.photoUrl}
                    alt={petData.name}
                    className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-lg"
                  />
                </div>
              )}

              {/* Name & Basic Info */}
              <div className="text-center mb-6">
                <h2 className="text-3xl font-extrabold text-gray-800 mb-2">
                  {petData.name || "Your Pet's Name"}
                </h2>
                <p className="text-gray-600">
                  {petData.breed && `${petData.breed} • `}
                  {petData.age && `${petData.age}`}
                </p>
              </div>

              {/* Bio */}
              {petData.bio && (
                <div className="mb-6 p-4 bg-white rounded-xl shadow-sm">
                  <h4 className="font-bold text-gray-700 mb-2">About</h4>
                  <p className="text-gray-600">{petData.bio}</p>
                </div>
              )}

              {/* Personality */}
              {petData.personality.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3 text-center">Personality</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {petData.personality.map(trait => (
                      <span
                        key={trait}
                        className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full text-sm font-medium"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {petData.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-bold text-gray-700 mb-3 text-center">Special Skills</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {petData.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-medium"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Template-specific sections */}
              {activeTab === "influencer" && petData.instagram && (
                <div className="mb-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl text-center">
                  <p className="text-2xl mb-1">📷</p>
                  <p className="font-bold text-purple-700">{petData.instagram}</p>
                  <p className="text-sm text-gray-600">Follow my adventures!</p>
                </div>
              )}

              {(activeTab === "adoption" || activeTab === "petsitter") && petData.medicalNotes && (
                <div className="mb-6 p-4 bg-yellow-50 rounded-xl">
                  <h4 className="font-bold text-yellow-800 mb-2">🏥 Medical Notes</h4>
                  <p className="text-yellow-700 text-sm">{petData.medicalNotes}</p>
                </div>
              )}

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t-2 border-dashed border-gray-300 text-center">
                <h4 className="font-bold text-gray-700 mb-3">Contact Information</h4>
                {petData.ownerName && <p className="text-gray-600">👤 {petData.ownerName}</p>}
                {petData.contactEmail && <p className="text-gray-600">✉️ {petData.contactEmail}</p>}
                {petData.location && <p className="text-gray-600">📍 {petData.location}</p>}
              </div>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-sm text-gray-400">
                  Made with 🐾 on PetResume
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .template-card {
            box-shadow: none !important;
            border: 1px solid #eee;
          }
        }
      `}</style>
    </div>
  );
}
