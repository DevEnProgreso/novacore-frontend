import { useState, useEffect } from "react";
import setup from "../Assets/banners/setup.jpg";
import gpu from "../Assets/banners/gpu.jpg";
import ram from "../Assets/banners/ram.jpg";

const slides = [
  {
    title: "BUILD YOUR",
    highlight: "DREAM PC",
    subtitle:
      "Premium components for gamers, creators, and enthusiasts. Next-gen hardware at your fingertips.",
    cta: "SHOP NOW",
    image: setup,
  },
  {
    title: "NEXT-GEN",
    highlight: "GRAPHICS",
    subtitle:
      "Experience ultra-realistic gaming with the latest GPUs. Power meets performance.",
    cta: "VIEW GPUS",
    image: gpu,
  },
  {
    title: "BLAZING FAST",
    highlight: "MEMORY",
    subtitle:
      "Upgrade your rig with high-speed DDR5 RAM. Zero lag, maximum multitasking power.",
    cta: "EXPLORE RAM",
    image: ram,
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[current];

  return (
    <div className="relative overflow-hidden border-b border-cyan-500/30 h-[500px]">
      {/* Imagen de fondo */}
      <div
        key={current}
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 animate-[fadeIn_1s_ease-out]"
        style={{ backgroundImage: `url(${slide.image})` }}
      ></div>

      {/* Overlay oscuro con tinte neón para legibilidad */}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-900/30"></div>

      {/* Contenido del slide */}
      <div className="relative max-w-7xl mx-auto px-8 h-full flex flex-col items-center justify-center text-center">
        <h1
          key={`title-${current}`}
          className="text-6xl font-bold text-white mb-4 tracking-tight animate-[fadeIn_0.8s_ease-out] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
        >
          {slide.title}{" "}
          <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
            {slide.highlight}
          </span>
        </h1>
        <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {slide.subtitle}
        </p>
        <a
          href="#products"
          className="inline-block border border-cyan-500
        text-cyan-400 hover:bg-cyan-500 hover:text-black px-8 py-3 rounded
        tracking-widest font-bold transition duration-200
        drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] bg-black/40"
        >
          {slide.cta}
        </a>
      </div>

      {/* Flecha izquierda */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 hover:bg-cyan-500/20 w-12 h-12 rounded-full flex items-center justify-center text-2xl transition duration-200 border border-cyan-500/30 bg-black/40"
      >
        ‹
      </button>

      {/* Flecha derecha */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 hover:bg-cyan-500/20 w-12 h-12 rounded-full flex items-center justify-center text-2xl transition duration-200 border border-cyan-500/30 bg-black/40"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition duration-200 ${
              current === index
                ? "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                : "bg-gray-600 hover:bg-gray-500"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;
