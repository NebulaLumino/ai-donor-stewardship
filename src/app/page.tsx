"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    donorName: "",
    giftAmount: "",
    orgName: "",
    givingHistory: "",
    programsSupported: "",
    eventAttended: "",
    recognitionTier: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.donorName || !form.giftAmount) {
      setError("Please fill in donor name and gift amount.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) {
        return <h2 key={i} className="text-xl font-bold text-green-200 mt-6 mb-2">{trimmed.replace("## ", "")}</h2>;
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={i} className="text-base font-semibold text-green-300 mt-4 mb-1">{trimmed.replace("### ", "")}</h3>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return <li key={i} className="text-gray-300 text-sm leading-relaxed ml-4 mb-1">{trimmed.substring(2)}</li>;
      }
      if (trimmed === "") return <br key={i} />;
      return <p key={i} className="text-gray-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl">💚</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              AI Donor Stewardship Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Generate personalized thank-you letters, stewardship reports, impact stories, and recognition tier notes for your donors.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Donor Name *</label>
              <input name="donorName" value={form.donorName} onChange={handleChange} placeholder="Margaret Chen"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Gift Amount *</label>
              <input name="giftAmount" value={form.giftAmount} onChange={handleChange} placeholder="$5,000"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Organization Name</label>
              <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="Children First Foundation"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Recognition Tier</label>
              <select name="recognitionTier" value={form.recognitionTier} onChange={handleChange}
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition">
                <option value="">Auto-detect from gift amount</option>
                <option value="Friend">Friend ($100-$499)</option>
                <option value="Patron">Patron ($500-$2,499)</option>
                <option value="Benefactor">Benefactor ($2,500-$9,999)</option>
                <option value="Champion">Champion ($10,000-$49,999)</option>
                <option value="Founders Circle">Founders Circle ($50,000+)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Giving History</label>
            <textarea name="givingHistory" value={form.givingHistory} onChange={handleChange} rows={2}
              placeholder="e.g., Donor since 2018, gave $2,500 last year, increased gift by 20% this year"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Programs Supported</label>
            <textarea name="programsSupported" value={form.programsSupported} onChange={handleChange} rows={2}
              placeholder="e.g., After-school tutoring program, college scholarship fund, youth mentorship initiative"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Event Attended (optional)</label>
            <input name="eventAttended" value={form.eventAttended} onChange={handleChange} placeholder="e.g., Annual Gala 2026, Community Walk 2025"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition" />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/30 text-sm">
            {loading ? "Generating Stewardship Package..." : "Generate Donor Stewardship Package"}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-green-300">Generated Stewardship Package</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-gray-400 hover:text-green-300 transition">📋 Copy</button>
            </div>
            <div className="space-y-0.5">{renderMarkdown(result)}</div>
          </div>
        )}
      </div>
    </main>
  );
}
