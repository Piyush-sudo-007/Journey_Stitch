import React, { useEffect, useState } from "react";
import { Timeline } from "./components/Timeline";
import { FrictionHeatmap } from "./components/FrictionHeatmap";
import {
  Layers,
  UserCheck,
  RefreshCw,
  Activity,
  Users,
  BarChart3,
} from "lucide-react";

export default function App() {
  const [profiles, setProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState("");
  const [journeyData, setJourneyData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/profiles");
      const data = await res.json();

      if (data.profiles.length > 0) {
        setProfiles(data.profiles);
        setSelectedProfile(data.profiles[0]);
        loadJourney(data.profiles[0]);
      }
    } catch (err) {
      console.error("Failed to load profiles:", err);
    }
  };

  const loadJourney = async (profileId) => {
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:8000/api/journey/${profileId}`
      );
      const data = await res.json();
      setJourneyData(data);
    } catch (err) {
      console.error("Failed to load journey:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FBFF] via-[#F4F8FC] to-[#EEF3F9]">
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-[#006FCF] p-3 rounded-xl shadow-md">
              <Layers className="w-7 h-7 text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[#00175A]">
                AmEx Journey Intelligence
              </h1>

              <p className="text-sm text-slate-500">
                Unified Cross-Channel Customer Analytics Platform
              </p>
            </div>
          </div>

          <button
            onClick={fetchProfiles}
            className="flex items-center gap-2 bg-[#006FCF] hover:bg-[#0059A8] text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* HERO SECTION */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-[#00175A] via-[#003E8A] to-[#006FCF] rounded-3xl p-8 text-white shadow-xl">
            <h2 className="text-3xl font-bold mb-3">
              Customer Journey Intelligence
            </h2>

            <p className="text-blue-100 max-w-3xl leading-relaxed">
              Visualize customer interactions across digital and physical
              channels, identify friction points, and gain actionable insights
              through AI-powered journey stitching.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <Users className="w-6 h-6 mb-2" />
                <h4 className="font-semibold">Profiles</h4>
                <p className="text-sm text-blue-100">
                  Unified customer identities
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <Activity className="w-6 h-6 mb-2" />
                <h4 className="font-semibold">Journey Tracking</h4>
                <p className="text-sm text-blue-100">
                  Real-time touchpoint analysis
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <BarChart3 className="w-6 h-6 mb-2" />
                <h4 className="font-semibold">Analytics</h4>
                <p className="text-sm text-blue-100">
                  Friction & engagement insights
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
              <h3 className="flex items-center gap-2 text-[#00175A] font-semibold mb-5">
                <UserCheck className="w-5 h-5 text-[#006FCF]" />
                Stitched Profiles
              </h3>

              <div className="space-y-3 max-h-[650px] overflow-y-auto">
                {profiles.map((pid) => (
                  <button
                    key={pid}
                    onClick={() => {
                      setSelectedProfile(pid);
                      loadJourney(pid);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                      selectedProfile === pid
                        ? "bg-[#EAF4FF] border-[#006FCF] text-[#00175A] shadow-sm"
                        : "bg-white border-slate-200 text-slate-700 hover:border-[#006FCF] hover:shadow-sm"
                    }`}
                  >
                    <div className="font-medium">{pid}</div>

                    <div className="text-xs mt-1 text-slate-500">
                      Customer Profile
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* CONTENT */}
          <section className="lg:col-span-3">
            {loading ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-16 text-center">
                <div className="w-10 h-10 border-4 border-slate-200 border-t-[#006FCF] rounded-full animate-spin mx-auto" />

                <p className="mt-5 text-slate-500">
                  Building customer journey graph...
                </p>
              </div>
            ) : journeyData ? (
              <div className="space-y-6">
                {/* HEATMAP CARD */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-[#00175A]">
                      Friction Analytics
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Analyze customer pain points and engagement patterns.
                    </p>
                  </div>

                  <FrictionHeatmap analytics={journeyData.analytics} />
                </div>

                {/* TIMELINE CARD */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                  <h3 className="text-xl font-bold text-[#00175A] mb-2">
                    Unified Customer Timeline
                  </h3>

                  <p className="text-sm text-slate-500 mb-6">
                    Chronologically stitched interactions across Web, Mobile,
                    Contact Center, and Branch channels.
                  </p>

                  <Timeline events={journeyData.timeline} />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-16 text-center">
                <h3 className="text-xl font-semibold text-[#00175A] mb-2">
                  No Profile Selected
                </h3>

                <p className="text-slate-500">
                  Choose a customer profile to view journey analytics and
                  interaction timelines.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}