import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../Store/userAuthSlice";
import { FiShoppingCart } from "react-icons/fi";

function Navbar() {
  const user = useSelector((state) => state.userAuthStore);
  const cartItems = useSelector((state) => state.cartStore.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isAdmin = user.role?.toLowerCase() === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(clearUser());
    navigate("/login");
  };

  return (
    <nav className="bg-black border-b border-cyan-500 px-8 py-4 flex justify-between items-center">
      {/* LOGO */}
      <Link
        to="/"
        className="text-2xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      >
        NOVA<span className="text-white">CORE</span>
      </Link>

      {/* NAV LINKS CENTRALES */}
      <div className="hidden md:flex gap-8 items-center">
        <Link
          to="/"
          className="text-gray-400 hover:text-cyan-400 transition duration-200 tracking-wide text-sm"
        >
          HOME
        </Link>

        {user.token && (
          <Link
            to="/orders"
            className="text-gray-400 hover:text-cyan-400 transition duration-200 tracking-wide text-sm"
          >
            MY ORDERS
          </Link>
        )}

        {/* LINKS DE ADMIN */}
        {isAdmin && (
          <>
            <Link
              to="/admin/component/create"
              className="text-purple-400 hover:text-purple-300 transition duration-200 tracking-wide text-sm"
            >
              ADD PRODUCT
            </Link>
            <Link
              to="/admin/orders"
              className="text-purple-400 hover:text-purple-300 transition duration-200 tracking-wide text-sm"
            >
              MANAGE ORDERS
            </Link>
          </>
        )}
      </div>

      {/* ZONA DERECHA: CARRITO + USUARIO */}
      <div className="flex gap-6 items-center">
        {/* CART ICON */}
        <Link
          to="/cart"
          className="relative text-gray-400 hover:text-cyan-400 transition duration-200"
        >
          <FiShoppingCart size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-cyan-500 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-[0_0_8px_rgba(34,211,238,0.8)]">
              {totalItems}
            </span>
          )}
        </Link>

        {/* DIVISOR */}
        <div className="h-6 w-px bg-gray-700"></div>

        {user.token ? (
          <div className="flex gap-4 items-center">
            <span className="text-cyan-400 text-sm hidden lg:inline">
              👾 {user.name}
            </span>
            <button
              className="border border-red-500 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded transition duration-200 tracking-wide text-sm"
              onClick={handleLogout}
            >
              LOGOUT
            </button>
          </div>
        ) : (
          <div className="flex gap-4 items-center">
            <Link
              to="/login"
              className="text-gray-400 hover:text-cyan-400 transition duration-200 tracking-wide text-sm"
            >
              LOGIN
            </Link>
            <Link
              to="/register"
              className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-2 rounded transition duration-200 tracking-wide text-sm drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]"
            >
              REGISTER
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
