import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiInstagram, FiYoutube } from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/30 mt-auto">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] mb-4">
              NOVA<span className="text-white">CORE</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium PC components for gamers, creators, and enthusiasts. Build
              your dream rig with next-gen hardware.
            </p>
          </div>

          {/* SHOP */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">SHOP</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  All Components
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  GPUs
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  Processors
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  Memory
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">SUPPORT</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition"
                >
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide">
              STAY UPDATED
            </h3>
            <p className="text-gray-500 text-sm mb-3">
              Get the latest deals and product drops.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-950 border border-gray-700 focus:border-cyan-500 text-white px-3 py-2 rounded outline-none transition text-sm"
              />
              <button className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-2 rounded text-sm transition duration-200">
                →
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2026 NovaCore. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="#"
              className="text-gray-500 hover:text-cyan-400 transition"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-cyan-400 transition"
            >
              <FiTwitter size={20} />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-cyan-400 transition"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-cyan-400 transition"
            >
              <FiYoutube size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
