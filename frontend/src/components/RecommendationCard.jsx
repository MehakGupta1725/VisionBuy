export default function RecommendationCard({ rec }) {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 shadow-lg">
      <h3 className="text-xl font-bold mb-4">
        Recommended: {rec.recommended_site}
      </h3>

      <ul className="space-y-2 text-white/90">
        {rec.reason.map((r, i) => (
          <li key={i}>• {r}</li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-white/70">
        Confidence: {rec.confidence}
      </p>
    </div>
  );
}