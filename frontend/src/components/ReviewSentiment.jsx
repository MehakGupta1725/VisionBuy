import { useState } from "react";
import axios from "axios";

export default function ReviewSentiment({ product }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/analyze-reviews",
        product
      );
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">
          Review Sentiment Analysis
        </h3>

        <button
          onClick={analyze}
          disabled={loading}
          className="bg-indigo-600 px-5 py-2 rounded-xl text-white font-medium hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Reviews"}
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-gray-400 text-sm">
          AI is analyzing hundreds of user reviews…
        </p>
      )}

      {/* Results */}
      {data && (
        <div className="space-y-6 mt-6">
          {/* Positive */}
          <SentimentBar
            label="Positive"
            value={data.positive}
            color="bg-green-500"
          />

          {/* Negative */}
          <SentimentBar
            label="Negative"
            value={data.negative}
            color="bg-red-500"
          />

          {/* Neutral */}
          <SentimentBar
            label="Neutral"
            value={data.neutral}
            color="bg-gray-400"
          />

          {/* Summary */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-gray-300">
              <span className="font-semibold text-white">
                Summary:
              </span>{" "}
              {data.summary}
            </p>
          </div>

          {/* Risk */}
          <div className="flex items-center justify-between bg-black/30 rounded-xl p-4">
            <span className="text-gray-400 text-sm">
              Buying Risk
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                data.risk === "Low"
                  ? "bg-green-600"
                  : data.risk === "Medium"
                  ? "bg-yellow-600"
                  : "bg-red-600"
              }`}
            >
              {data.risk}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Helper Component ---------- */

function SentimentBar({ label, value, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{label}</span>
        <span className="text-gray-400">{value}%</span>
      </div>

      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
        <div
          className={`${color} h-3 rounded-full transition-all`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}