import { useState } from "react";
import { analyzeProduct } from "./api";
import ImageUpload from "./components/ImageUpload";
import ProductCard from "./components/ProductCard";
import RecommendationCard from "./components/RecommendationCard";
import ChatBox from "./components/ChatBox";
import ReviewSentiment from "./components/ReviewSentiment";


export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file) => {
    setLoading(true);
    const result = await analyzeProduct(file);
    setData(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Hero Section */}
      <div className="text-center pt-16 pb-10">
        <h1 className="text-4xl font-bold tracking-tight">
          VisionBuy AI
        </h1>
        <p className="text-gray-400 mt-3">
          AI-powered smart purchase assistant
        </p>
      </div>

      {/* Upload Card */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-xl">
          <ImageUpload onUpload={handleUpload} />

          {loading && (
            <div className="mt-4 text-center text-gray-400">
              Analyzing image with AI...
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {data && (
        <div className="max-w-6xl mx-auto mt-12 px-6 space-y-8">

          <div className="grid md:grid-cols-2 gap-8">
            <ProductCard product={data.refined_product} />
            <RecommendationCard rec={data.recommendation} />
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <ChatBox
              product={data.refined_product}
              prices={data.price_comparison}
              recommendation={data.recommendation}
            />
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <ReviewSentiment product={data.refined_product} />
          </div>
        </div>
      )}

      <div className="h-16"></div>
    </div>
  );
}