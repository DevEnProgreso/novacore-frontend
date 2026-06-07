function PromoBanner() {
  return (
    <div className="px-8 py-12">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl border border-cyan-500/30">
        {/* Glows de fondo */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-900/10 to-purple-500/20"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px]"></div>

        <div className="relative px-10 py-14 text-center">
          <p className="text-cyan-400 tracking-widest text-sm mb-3 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            LIMITED TIME OFFER
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            UP TO{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
              15% OFF
            </span>{" "}
            SELECT GPUS
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Upgrade your rig today. Premium graphics cards at unbeatable prices
            while stocks last.
          </p>
          <a
            href="#products"
            className="inline-block border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-8 py-3 rounded tracking-widest font-bold transition duration-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
          >
            SHOP DEALS
          </a>
        </div>
      </div>
    </div>
  );
}

export default PromoBanner;
