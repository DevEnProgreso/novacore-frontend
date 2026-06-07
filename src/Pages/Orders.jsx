import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosInstance from "../Api/axiosConfig";

function Orders() {
  const user = useSelector((state) => state.userAuthStore);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await axiosInstance.get(`/api/OrderHeader?userId=${user.id}`);
      setOrders(res.data.result);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user.id]);

  const handleRating = async (detail, rating) => {
    try {
      await axiosInstance.put("/api/OrderDetails/UpdateOrderDetail", {
        orderDetailId: detail.orderDetailId,
        componentItemId: detail.componentItemId,
        rating: rating,
      });
      // Recargar las órdenes para reflejar el nuevo rating
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to submit rating");
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "text-yellow-400 border-yellow-400/50 bg-yellow-400/10";
      case "confirmed":
        return "text-cyan-400 border-cyan-400/50 bg-cyan-400/10";
      case "shipped":
        return "text-blue-400 border-blue-400/50 bg-blue-400/10";
      case "delivered":
        return "text-green-400 border-green-400/50 bg-green-400/10";
      case "cancelled":
        return "text-red-400 border-red-400/50 bg-red-400/10";
      default:
        return "text-gray-400 border-gray-400/50 bg-gray-400/10";
    }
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

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-red-400 text-xl">{error}</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">No orders yet</h2>
        <p className="text-gray-500 mb-8">
          Place your first order to see it here.
        </p>
        <Link
          to="/"
          className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-8 py-3 rounded tracking-widest font-bold transition duration-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
        >
          SHOP NOW
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        MY ORDERS
      </h1>

      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {orders.map((order) => {
          const isDelivered = order.status?.toLowerCase() === "delivered";

          return (
            <div
              key={order.orderHeaderId}
              className="bg-gray-950 border border-gray-800 hover:border-cyan-500 rounded-lg p-6 transition duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              {/* HEADER DE LA ORDEN */}
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-800">
                <div>
                  <p className="text-white font-bold text-lg">
                    Order #{order.orderHeaderId}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {new Date(order.orderDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded border ${getStatusColor(
                    order.status,
                  )}`}
                >
                  {order.status?.toUpperCase()}
                </span>
              </div>

              {/* ITEMS DE LA ORDEN */}
              <div className="flex flex-col gap-3 mb-4">
                {order.orderDetails?.map((detail) => (
                  <div
                    key={detail.orderDetailId}
                    className="flex justify-between items-center text-sm"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-gray-300">
                        {detail.itemName}{" "}
                        <span className="text-gray-500">
                          x{detail.quantity}
                        </span>
                      </span>

                      {/* RATING - solo si está delivered */}
                      {isDelivered && (
                        <div className="flex gap-1 items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => handleRating(detail, star)}
                              className={`text-lg transition hover:scale-110 ${
                                star <= (detail.componentItem?.rating || 0)
                                  ? "text-cyan-400"
                                  : "text-gray-700 hover:text-cyan-400/50"
                              }`}
                            >
                              ★
                            </button>
                          ))}
                          {detail.componentItem?.rating > 0 && (
                            <span className="text-gray-500 text-xs ml-2">
                              Your rating
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <span className="text-white">
                      ${(detail.price * detail.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                <span className="text-gray-400 text-sm">
                  {order.totalItem} item(s)
                </span>
                <span className="text-cyan-400 font-bold text-xl">
                  ${order.orderTotal.toFixed(2)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Orders;
