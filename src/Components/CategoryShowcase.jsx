import {
  FiCpu,
  FiHardDrive,
  FiMonitor,
  FiServer,
  FiZap,
  FiBox,
  FiWind,
  FiMousePointer,
  FiType,
  FiGrid,
} from "react-icons/fi";

// Mapeo de categoría → ícono
const categoryIcons = {
  GPU: FiZap,
  CPU: FiCpu,
  RAM: FiServer,
  Monitor: FiMonitor,
  Storage: FiHardDrive,
  Motherboard: FiGrid,
  "Power Supply": FiZap,
  "Computer Case": FiBox,
  "CPU Coolers": FiWind,
  Mouse: FiMousePointer,
  Keyboard: FiType,
};

function CategoryShowcase({ categories, onSelectCategory }) {
  // Quitamos "All" para mostrar solo categorías reales
  const realCategories = categories.filter((c) => c !== "All");

  if (realCategories.length === 0) return null;

  return (
    <div className="px-8 py-12">
      <h2 className="text-4xl font-bold text-cyan-400 text-center mb-2 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        SHOP BY CATEGORY
      </h2>
      <p className="text-gray-500 text-center mb-10">
        Find exactly what your build needs
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-7xl mx-auto">
        {realCategories.map((cat) => {
          const Icon = categoryIcons[cat] || FiBox;
          return (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-gray-950 border border-gray-800 hover:border-cyan-500 rounded-lg p-6 flex flex-col items-center gap-3 transition duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:-translate-y-1 group"
            >
              <div className="text-gray-400 group-hover:text-cyan-400 transition drop-shadow-[0_0_8px_rgba(34,211,238,0)] group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                <Icon size={36} />
              </div>
              <span className="text-gray-300 group-hover:text-cyan-400 text-sm tracking-wide text-center transition">
                {cat.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryShowcase;
