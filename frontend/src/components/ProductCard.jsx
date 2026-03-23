export default function ProductCard({ product }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
      <h2 className="text-2xl font-semibold mb-4">
        {product.product_name}
      </h2>

      <div className="space-y-2 text-gray-300">
        <p>Category: {product.category}</p>
        <p>Brand: {product.brand}</p>
      </div>
    </div>
  );
}