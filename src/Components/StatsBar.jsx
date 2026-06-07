import { FiTruck, FiShield, FiHeadphones, FiCreditCard } from "react-icons/fi";

const stats = [
  { icon: FiTruck, title: "FREE SHIPPING", subtitle: "On orders over $500" },
  { icon: FiShield, title: "2-YEAR WARRANTY", subtitle: "On all components" },
  { icon: FiHeadphones, title: "24/7 SUPPORT", subtitle: "Expert assistance" },
  { icon: FiCreditCard, title: "SECURE PAYMENT", subtitle: "100% protected" },
];

function StatsBar() {
  return (
    <div className="bg-gray-950 border-y border-cyan-500/20 py-8 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-4 justify-center sm:justify-start"
            >
              <div className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                <Icon size={32} />
              </div>
              <div>
                <p className="text-white font-bold text-sm tracking-wide">
                  {stat.title}
                </p>
                <p className="text-gray-500 text-xs">{stat.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StatsBar;
