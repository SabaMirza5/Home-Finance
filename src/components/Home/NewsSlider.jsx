import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const news = [
  {
    id: 1,
    date: "7 oktober 2025",
    tag: "Beleggen",
    title: "AI-ETF 2025: Zo beleg je in de volgende groeicyclus",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.",
  },
  {
    id: 2,
    date: "2 oktober 2025",
    tag: "Hypotheek",
    title: "Hoe beleggen in indices in 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.",
  },
  {
    id: 3,
    date: "1 oktober 2025",
    tag: "Nieuws",
    title: "Hypotheekrenteaftrek in de verkiezingen",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.",
  },
  {
    id: 4,
    date: "30 september 2025",
    tag: "Hypotheek",
    title: "Pas op: starter stuurt huizenmarkt",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.",
  },
  {
    id: 5,
    date: "28 september 2025",
    tag: "Nieuws",
    title: "Nieuwe hypotheekregels uitgelegd",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis.",
  },
];

const cards = [...news, ...news];

export default function NewsSlider() {
  const sliderRef = useRef(null);

  const x = useMotionValue(0);

  const [paused, setPaused] = useState(false);

  const CARD_WIDTH = 380;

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
    <section className=" overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between mb-12 md:flex-row flex-col md:gap-0 gap-5">
          <div>
            <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
              Hypotheek nieuws
            </span>

            <h2 className="mt-3 md:text-3xl text-lg font-semibold text-primary leading-tight">
              Het <span className="font-bold">laatste nieuws</span>
              van hypotheek experts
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
              className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* PART 2 STARTS HERE */}
      <div className="relative">
        {/* Left Fade */}

        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-white to-transparent" />

        {/* Right Fade */}

        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-white to-transparent" />

        {/* Slider */}

        <motion.div
          ref={sliderRef}
          style={{ x }}
          className="flex md:gap-6 gap-3 w-max px-5"
        >
          {cards.map((item, index) => (
            <motion.div
              key={`${item.id}-${index}`}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              whileHover={{
                y: -12,
                transition: {
                  duration: 0.25,
                },
              }}
              className="md:w-[440px]  w-[300px] rounded-3xl bg-[#EEF2F7] md:p-12 p-5 flex-shrink-0 shadow-sm cursor-pointer"
            >
              {/* TOP */}

              <div className="flex items-center justify-between">
                <span className="font-normal text-[#124981] text-sm ">
                  {item.date}
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">
                  {item.tag}
                </span>
              </div>

              {/* TITLE */}

              <h3 className="mt-7 2xl:text-2xl text-lg  font-bold text-primary">
                {item.title}
              </h3>

              {/* DESCRIPTION */}

              <p className="md:mt-5 mt-3 text-[#131A20] md:text-base text-xs font-normal leading-7">
                {item.description}
              </p>

              {/* BUTTON */}

              <button className="mt-8  text-[#131A20] hover:text-orange-500 text-base font-bold transition flex items-center gap-2">
                Lees verder
                <span className="text-lg">→</span>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Button */}

      <div className="max-w-7xl mx-auto px-5 ">
        <motion.button
          whileHover={{
            scale: 1.04,
          }}
          whileTap={{
            scale: 0.96,
          }}
          className="md:mt-12 mt-5 rounded-full bg-[#FF6614] hover:bg-orange-600 transition md:px-8 px-4 py-4 text-white font-semibold shadow-lg md:text-base text-sm"
        >
          Lees al het hypotheek nieuws →
        </motion.button>
      </div>



      <div className="2xl:mt-28 mt-12 flex items-center justify-center md:mx-0 mx-5">
        <img src="./finance.png" alt="" />
      </div>
    </section>
  );
}
