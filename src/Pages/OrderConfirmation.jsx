import { useLocation, useNavigate, Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";

function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId;

  // Si entran directo sin orden, los mandamos al home
  if (!orderId) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <button
          onClick={() => navigate("/")}
          className="text-cyan-400 hover:underline"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-gray-950 border border-cyan-500 rounded-lg p-10 text-center shadow-[0_0_30px_rgba(34,211,238,0.3)]">
        <div className="flex justify-center mb-6">
          <FiCheckCircle
            size={80}
            className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-[fadeIn_0.6s_ease-out]"
          />
        </div>

        <h1 className="text-3xl font-bold text-white mb-3 tracking-wide">
          ORDER CONFIRMED!
        </h1>
        <p className="text-gray-400 mb-2">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="text-cyan-400 font-bold text-lg mb-8">Order #{orderId}</p>

        <div className="flex flex-col gap-3">
          <Link
            to="/orders"
            className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-6 py-3 rounded tracking-widest font-bold transition duration-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
          >
            VIEW MY ORDERS
          </Link>
          <Link
            to="/"
            className="text-gray-400 hover:text-cyan-400 transition duration-200"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
