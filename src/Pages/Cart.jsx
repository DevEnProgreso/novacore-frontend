import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../Store/cartSlice";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";

function Cart() {
  const cartItems = useSelector((state) => state.cartStore.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-4">
        <FiShoppingCart size={80} className="text-gray-700 mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-8">
          Add some components to get started.
        </p>
        <button
          onClick={() => navigate("/")}
          className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-8 py-3 rounded tracking-widest font-bold transition duration-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
        >
          SHOP NOW
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        YOUR CART
      </h1>

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* LISTA DE ITEMS */}
        <div className="flex-1 flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-950 border border-gray-800 rounded-lg p-4 flex gap-4 items-center"
            >
              <img
                src={`https://localhost:7076/${item.image}`}
                alt={item.name}
                className="w-24 h-24 object-contain bg-black rounded"
              />

              <div className="flex-1">
                <h3 className="text-white font-bold">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="text-cyan-400 font-bold mt-1">${item.price}</p>
              </div>

              {/* CONTROLES DE CANTIDAD */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="border border-gray-700 text-cyan-400 hover:border-cyan-500 w-8 h-8 rounded transition"
                >
                  -
                </button>
                <span className="text-white w-6 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="border border-gray-700 text-cyan-400 hover:border-cyan-500 w-8 h-8 rounded transition"
                >
                  +
                </button>
              </div>

              {/* SUBTOTAL */}
              <p className="text-white font-bold w-24 text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              {/* ELIMINAR */}
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-400 hover:text-red-500 transition"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* RESUMEN */}
        <div className="lg:w-80 bg-gray-950 border border-cyan-500 rounded-lg p-6 h-fit shadow-[0_0_20px_rgba(34,211,238,0.2)]">
          <h2 className="text-xl font-bold text-cyan-400 mb-4 tracking-wide">
            ORDER SUMMARY
          </h2>

          <div className="flex justify-between text-gray-400 mb-2">
            <span>Items</span>
            <span>{cartItems.reduce((s, i) => s + i.quantity, 0)}</span>
          </div>

          <div className="flex justify-between text-white text-lg font-bold border-t border-gray-800 pt-4 mt-4">
            <span>Total</span>
            <span className="text-cyan-400">${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded tracking-widest font-bold transition duration-200 mt-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
          >
            CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
