import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Api/axiosConfig";
import { clearCart } from "../Store/cartSlice";

function Checkout() {
  const cartItems = useSelector((state) => state.cartStore.items);
  const user = useSelector((state) => state.userAuthStore);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    pickUpName: user.name || "",
    pickUpEmail: user.email || "",
    pickUpPhoneNumber: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const orderPayload = {
        pickUpName: formData.pickUpName,
        pickUpPhoneNumber: formData.pickUpPhoneNumber,
        pickUpEmail: formData.pickUpEmail,
        applicationUserId: user.id,
        orderTotal: total,
        totalItem: totalItems,
        status: "Pending",
        orderDetailsDto: cartItems.map((item) => ({
          componentItemId: item.id,
          quantity: item.quantity,
          itemName: item.name,
          price: item.price,
        })),
      };

      const res = await axiosInstance.post("/api/OrderHeader", orderPayload);

      const orderId = res.data.result.orderHeaderId;

      dispatch(clearCart());
      navigate("/order-confirmation", { state: { orderId } });
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.errorMessage?.[0] || "Failed to place order";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-500 text-xl">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        CHECKOUT
      </h1>

      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
        {/* FORMULARIO DE PICKUP */}
        <div className="flex-1 bg-gray-950 border border-cyan-500 rounded-lg p-8 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
          <h2 className="text-xl font-bold text-cyan-400 mb-6 tracking-wide">
            PICKUP DETAILS
          </h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="pickUpName"
              placeholder="Full Name"
              value={formData.pickUpName}
              onChange={handleChange}
              required
              className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
            />
            <input
              type="email"
              name="pickUpEmail"
              placeholder="Email"
              value={formData.pickUpEmail}
              onChange={handleChange}
              required
              className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
            />
            <input
              type="tel"
              name="pickUpPhoneNumber"
              placeholder="Phone Number"
              value={formData.pickUpPhoneNumber}
              onChange={handleChange}
              required
              className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
            />

            <button
              type="submit"
              disabled={loading}
              className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded tracking-widest font-bold transition duration-200 mt-2 disabled:opacity-50 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
            >
              {loading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </form>
        </div>

        {/* RESUMEN */}
        <div className="lg:w-80 bg-gray-950 border border-gray-800 rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold text-cyan-400 mb-4 tracking-wide">
            ORDER SUMMARY
          </h2>

          <div className="flex flex-col gap-3 mb-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-400">
                  {item.name} x{item.quantity}
                </span>
                <span className="text-white">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-white text-lg font-bold border-t border-gray-800 pt-4">
            <span>Total</span>
            <span className="text-cyan-400">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
