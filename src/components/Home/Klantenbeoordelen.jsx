import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";

const news = [
  {
    id: 1,
    date: "Geweldige informatie voorziening",
    title: "Jan uit Nijmegen",
    description:
      "“Hielp me goed en duidelijk met het berekenen van mijn hypotheek ruimte en maandlasten. Geeft ook duidelijk inzicht wat de gevolgen zijn van verschillende ...”",
  },
  {
    id: 2,
    date: "Uitstekende service",
    title: "Sanne uit Utrecht",
    description:
      "“Heel vriendelijk geholpen en alles werd duidelijk uitgelegd. Ik wist precies waar ik aan toe was en voelde me goed begeleid tijdens het hele traject.”",
  },
  {
    id: 3,
    date: "Professioneel advies",
    title: "Mark uit Rotterdam",
    description:
      "“De adviseur nam ruim de tijd om mijn situatie te begrijpen en gaf eerlijk en deskundig advies. Ik ben erg tevreden met het resultaat.”",
  },
  {
    id: 4,
    date: "Snel en betrouwbaar",
    title: "Lisa uit Eindhoven",
    description:
      "“Binnen korte tijd had ik alle informatie die ik nodig had. De communicatie verliep soepel en alles werd snel geregeld. Zeker een aanrader!”",
  },
  {
    id: 5,
    date: "Top ervaring",
    title: "Peter uit Amsterdam",
    description:
      "“Van begin tot eind uitstekend geholpen. Heldere uitleg, snelle reacties en een persoonlijke aanpak maakten het proces erg prettig.”",
  },
];

const cards = [...news, ...news];

export default function Klantenbeoordelen() {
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
    <>
      <section className="py-10 overflow-hidden bg-[#EEF2F7]  mb-5 lg:rounded-bl-[120px]  rounded-none">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-[35%] -mt-36 -mb-60  lg:block hidden">
            <img src="./img2.png" alt="" className="w-full  h-full" />
          </div>
          <div className="w-full lg:w-[65%] overflow-hidden">
            <div className="max-w-7xl mx-auto px-5">
              <div className="flex items-center justify-between mb-12 md:flex-row flex-col md:gap-0 gap-5">
                <div>
                  <span className="inline-flex px-4 py-2 rounded-full bg-white text-blue-700 text-xs font-medium">
                    Dit zeggen klanten over ons
                  </span>

                  <h2 className="mt-5 md:text-3xl text-lg font-semibold text-primary leading-tight">
                    Klanten beoordelen ons met <br /> een{" "}
                    <span className="font-bold">9.4 van de 10</span>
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
            <div className="relative">
              {/* Left Fade */}
              <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-white to-transparent" />

              {/* Right Fade */}
              <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-white to-transparent" />

              {/* Slider */}
              <motion.div
                ref={sliderRef}
                style={{ x }}
                className="flex gap-6 w-max px-5"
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
                    className="md:w-[360px]  w-[300px] rounded-3xl bg-white md:p-8 p-4 flex-shrink-0 shadow-sm cursor-pointer"
                  >
                    <h3 className="mt-7 2xl:text-2xl text-lg font-bold text-primary">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-1 text-yellow-400">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>

                    <h3 className="font-medium text-[#131A20] text-base mt-3 ">
                      {item.date}
                    </h3>
                    <p className=" text-[#131A20] md:text-base text-xs font-normal leading-7">
                      {item.description}
                    </p>

                    {/* BUTTON */}
                    <button className="mt-8 text-[#131A20] hover:text-orange-500 text-base font-bold transition flex items-center gap-2">
                      Lees verder
                      <span className="text-lg">→</span>
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="md:my-20 my-10 flex items-center justify-center md:mx-0 mx-5">
        <img src="./finance.png" alt="" />
      </div>
    </>
  );
}
