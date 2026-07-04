
import React, { useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const news = [
  {
    id: 1,
    category: "Hypotheek update",
    title:
      "BNP Paribas hypotheek voor Frankrijk: complete gids voor uw Franse woningfinanciering",
    image: "./card.png",
  },
  {
    id: 2,
    category: "Hypotheek update",
    title:
      "Hypotheek betalen met Amex: kan het en hoe werkt het?",
   image: "./card.png",
  },
  {
    id: 3,
    category: "Hypotheek update",
    title:
      "Frankrijk hypotheek ING: zo regel je financiering voor Frans vastgoed",
  image: "./card.png",
  },
  {
    id: 4,
    category: "Hypotheek update",
    title:
      "Hypotheek voor Frankrijk: complete gids voor uw buitenlandse woning",
     image: "./card.png",
  },
];

const cards = [...news, ...news];

export default function NewsSliderSec() {
  const sliderRef = useRef(null);

  const x = useMotionValue(0);

  const [paused, setPaused] = useState(false);

  const CARD_WIDTH = 270;

  const SPEED = 0.6;

  useAnimationFrame(() => {
    if (paused) return;

    const current = x.get();

    const totalWidth = news.length * CARD_WIDTH;

    let next = current - SPEED;

    if (Math.abs(next) >= totalWidth) {
      next = 0;
    }

    x.set(next);
  });

  const handleNext = () => {
    x.set(x.get() - CARD_WIDTH);
  };

  const handlePrev = () => {
    x.set(x.get() + CARD_WIDTH);
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">

        <div className="flex md:flex-row flex-col items-center justify-between gap-6 mb-12">

          <div>
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
              Hypotheek updates
            </span>

            <h2 className="mt-5 md:text-4xl text-2xl font-semibold text-[#124981]">
              De meest actuele hypotheek updates
            </h2>
          </div>

          <div className="flex gap-3">

            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            >
              <FaArrowLeft />
            </button>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-xl bg-[#FF6614] text-white flex items-center justify-center hover:bg-orange-600 transition"
            >
              <FaArrowRight />
            </button>

          </div>

        </div>


              </div>

      {/* ================= Slider ================= */}

      <div className="relative">

        {/* Left Fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-white to-transparent" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-white to-transparent" />

        <motion.div
          ref={sliderRef}
          style={{ x }}
          className="flex gap-5 w-max px-5"
        >
          {cards.map((item, index) => (
            <motion.div
              key={`${item.id}-${index}`}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              whileHover={{
                y: -10,
                transition: { duration: 0.25 },
              }}
              className="md:w-[360px]   w-[310px] bg-[#FFF6F2] rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex-shrink-0 cursor-pointer"
            >
              {/* Image */}

              <div className="overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-[200px] object-cover"
                />
              </div>

              {/* Content */}

              <div className="p-5">

                <p className="text-[12px] text-gray-400 font-medium uppercase tracking-wide">
                  {item.category}
                </p>

                <h3 className="mt-3 md:text-2xl text-base leading-7 font-semibold text-[#124981] min-h-[125px]">
                  {item.title}
                </h3>

               


                 <button className="mt-5 rounded-full bg-[#FF6614]  font-semibold hover:bg-orange-600 transition   md:px-6 px-3 py-3 text-white md:text-base text-xs">
              Lees verder →
              </button>

              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>

            {/* Bottom Button */}

      <div className="max-w-7xl mx-auto px-5">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="mt-14 rounded-full bg-[#FF6614] hover:bg-orange-600 transition px-8 py-4 text-white font-semibold shadow-lg"
        >
          Lees al het hypotheek nieuws →
        </motion.button>
      </div>

      {/* Bottom Image */}

      <div className="mt-20 flex justify-center px-5">
        <img
          src="./finance.png"
          alt="Finance"
          className="max-w-full h-auto"
        />
      </div>

    </section>
  );
}