import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../Store/cartSlice";

function FeaturedProducts({ components }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Top 4 por rating (y si no hay rating, los primeros)
  const featured = [...components]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <div className="px-8 py-12">
      <h2 className="text-4xl font-bold text-cyan-400 text-center mb-2 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        FEATURED
      </h2>
      <p className="text-gray-500 text-center mb-10">
        Top-rated components our customers love
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {featured.map((item) => (
          <div
            key={item.id}
            className="bg-gray-950 border border-gray-800 hover:border-cyan-500 rounded-lg overflow-hidden transition duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:-translate-y-1 group"
          >
            <div
              onClick={() => navigate(`/component/${item.id}`)}
              className="h-48 overflow-hidden bg-black flex items-center justify-center cursor-pointer relative"
            >
              <span className="absolute top-2 left-2 bg-cyan-500 text-black text-xs px-2 py-1 rounded font-bold z-10">
                ★ FEATURED
              </span>
              <img
                src={`https://localhost:7076/${item.image}`}
                alt={item.name}
                className="h-full object-contain group-hover:scale-110 transition duration-300"
              />
            </div>

            <div className="p-4">
              <h3
                onClick={() => navigate(`/component/${item.id}`)}
                className="text-white font-bold text-lg mb-1 cursor-pointer hover:text-cyan-400 transition"
              >
                {item.name}
              </h3>
              <p className="text-gray-500 text-sm mb-2">{item.category}</p>

              {item.rating > 0 && (
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={
                        star <= item.rating ? "text-cyan-400" : "text-gray-700"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              )}

              <div className="flex justify-between items-center mt-3">
                <span className="text-cyan-400 font-bold text-xl">
                  ${item.price}
                </span>
                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-3 py-1 rounded text-sm transition duration-200"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedProducts;
