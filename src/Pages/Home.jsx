import { useState, useEffect } from "react";
import axiosInstance from "../Api/axiosConfig";
import HeroCarousel from "../Components/HeroCarousel";
import StatsBar from "../Components/StatsBar";
import CategoryShowcase from "../Components/CategoryShowcase";
import FeaturedProducts from "../Components/FeaturedProducts";
import PromoBanner from "../Components/PromoBanner";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../Store/cartSlice";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const res = await axiosInstance.get("/Components");
        setComponents(res.data.result);
      } catch (err) {
        console.error(err);
        setError("Failed to load components");
      } finally {
        setLoading(false);
      }
    };

    fetchComponents();
  }, []);

  const categories = ["All", ...new Set(components.map((c) => c.category))];

  const filteredComponents = components.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-cyan-400 text-xl tracking-widest animate-pulse">
          LOADING...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-4 tracking-widest drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
          🚧 DEMO MODE 🚧
        </h2>
        <p className="text-gray-300 text-lg mb-2 max-w-xl">
          The backend isn't running on this deployment.
        </p>
        <p className="text-gray-400 text-base max-w-xl mb-6">
          To view the page{" "}
          <span className="text-cyan-400 font-bold">100% working</span> (live
          products, cart, checkout & orders), contact{" "}
          <span className="text-cyan-400 font-bold">Frederick</span> 😎
        </p>
        <p className="text-gray-600 text-sm">
          Frontend: React + Vite + Tailwind · Backend: ASP.NET Core + SQL Server
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* HERO */}
      <HeroCarousel />

      {/* STATS BAR */}
      <StatsBar />

      {/* CATEGORÍAS */}
      <CategoryShowcase
        categories={categories}
        onSelectCategory={setSelectedCategory}
      />

      {/* FEATURED */}
      <FeaturedProducts components={components} />

      {/* PROMO BANNER */}
      <PromoBanner />

      {/* PRODUCTS SECTION */}
      <div id="products" className="px-8 py-12">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-8 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          OUR COMPONENTS
        </h2>

        {/* SEARCH + FILTERS */}
        <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          <input
            type="text"
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 bg-gray-950 border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />

          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded text-sm tracking-wide transition duration-200 border ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-black border-cyan-500"
                    : "border-gray-700 text-gray-400 hover:border-cyan-500 hover:text-cyan-400"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        {filteredComponents.length === 0 ? (
          <p className="text-gray-500 text-center text-lg">
            No components found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {filteredComponents.map((item) => (
              <div
                key={item.id}
                className="bg-gray-950 border border-gray-800 hover:border-cyan-500 rounded-lg overflow-hidden transition duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:-translate-y-1 group"
              >
                <div
                  onClick={() => navigate(`/component/${item.id}`)}
                  className="h-48 overflow-hidden bg-black flex items-center justify-center cursor-pointer"
                >
                  <img
                    src={`https://localhost:7076/${item.image}`}
                    alt={item.name}
                    className="h-full object-contain group-hover:scale-110 transition duration-300"
                  />
                </div>

                <div className="p-4">
                  {item.specialTag && (
                    <span className="inline-block bg-cyan-500/20 text-cyan-400 text-xs px-2 py-1 rounded mb-2 border border-cyan-500/50">
                      {item.specialTag}
                    </span>
                  )}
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
                            star <= item.rating
                              ? "text-cyan-400"
                              : "text-gray-700"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center">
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
        )}
      </div>
    </div>
  );
}

export default Home;
