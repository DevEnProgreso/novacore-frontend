import { useState, useEffect } from "react";
import axiosInstance from "../Api/axiosConfig";
import { FiTrash2 } from "react-icons/fi";

const STATUS_OPTIONS = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await axiosInstance.get("/api/OrderHeader");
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
  }, []);

  const handleStatusChange = async (order, newStatus) => {
    setUpdatingId(order.orderHeaderId);
    try {
      await axiosInstance.put(`/api/OrderHeader/${order.orderHeaderId}`, {
        orderHeaderId: order.orderHeaderId,
        pickUpName: order.pickUpName,
        pickUpPhoneNumber: order.pickUpPhoneNumber,
        pickUpEmail: order.pickUpEmail,
        status: newStatus,
      });
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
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

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-10 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        MANAGE ORDERS
      </h1>

      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        {orders.map((order) => (
          <div
            key={order.orderHeaderId}
            className="bg-gray-950 border border-gray-800 rounded-lg p-6"
          >
            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 pb-4 border-b border-gray-800">
              <div>
                <p className="text-white font-bold text-lg">
                  Order #{order.orderHeaderId}
                </p>
                <p className="text-gray-500 text-sm">
                  {order.pickUpName} · {order.pickUpEmail}
                </p>
                <p className="text-gray-500 text-sm">
                  {new Date(order.orderDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-3 py-1 rounded border ${getStatusColor(
                    order.status,
                  )}`}
                >
                  {order.status?.toUpperCase()}
                </span>

                {/* SELECTOR DE STATUS */}
                <select
                  value={order.status}
                  disabled={updatingId === order.orderHeaderId}
                  onChange={(e) => handleStatusChange(order, e.target.value)}
                  className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-3 py-2 rounded outline-none transition text-sm cursor-pointer disabled:opacity-50"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* ITEMS */}
            <div className="flex flex-col gap-2 mb-4">
              {order.orderDetails?.map((detail) => (
                <div
                  key={detail.orderDetailId}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-300">
                    {detail.itemName}{" "}
                    <span className="text-gray-500">x{detail.quantity}</span>
                  </span>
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
        ))}
      </div>
    </div>
  );
}

export default AdminOrders;
