import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axiosInstance from "../Api/axiosConfig";
import { addToCart } from "../Store/cartSlice";

function ComponentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [component, setComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchComponent = async () => {
      try {
        const res = await axiosInstance.get(`/Components/${id}`);
        setComponent(res.data.result);
      } catch (err) {
        console.error(err);
        setError("Component not found");
      } finally {
        setLoading(false);
      }
    };

    fetchComponent();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(component));
    }
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-cyan-400 text-xl tracking-widest animate-pulse">
          LOADING...
        </p>
      </div>
    );
  }

  if (error || !component) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <p className="text-red-400 text-xl mb-4">{error}</p>
        <button
          onClick={() => navigate("/")}
          className="text-cyan-400 hover:underline"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <button
        onClick={() => navigate("/")}
        className="text-gray-400 hover:text-cyan-400 transition mb-8 flex items-center gap-2"
      >
        ← Back to products
      </button>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* IMAGEN */}
        <div className="bg-gray-950 border border-gray-800 rounded-lg p-8 flex items-center justify-center">
          <img
            src={`https://localhost:7076/${component.image}`}
            alt={component.name}
            className="max-h-96 object-contain"
          />
        </div>

        {/* INFO */}
        <div className="flex flex-col">
          {component.specialTag && (
            <span className="inline-block w-fit bg-cyan-500/20 text-cyan-400 text-sm px-3 py-1 rounded mb-4 border border-cyan-500/50">
              {component.specialTag}
            </span>
          )}

          <h1 className="text-4xl font-bold text-white mb-2">
            {component.name}
          </h1>
          <p className="text-gray-500 text-lg mb-4">{component.category}</p>

          {/* RATING */}
          {component.rating > 0 && (
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= component.rating
                      ? "text-cyan-400 text-xl"
                      : "text-gray-700 text-xl"
                  }
                >
                  ★
                </span>
              ))}
            </div>
          )}

          <p className="text-gray-400 leading-relaxed mb-6">
            {component.description}
          </p>

          <p className="text-cyan-400 font-bold text-4xl mb-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
            ${component.price}
          </p>

          {/* CANTIDAD */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-400">Quantity:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="border border-gray-700 text-cyan-400 hover:border-cyan-500 w-10 h-10 rounded transition"
              >
                -
              </button>
              <span className="text-white w-8 text-center text-lg">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="border border-gray-700 text-cyan-400 hover:border-cyan-500 w-10 h-10 rounded transition"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={handleAddToCart}
            className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-8 py-4 rounded tracking-widest font-bold transition duration-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComponentDetail;
