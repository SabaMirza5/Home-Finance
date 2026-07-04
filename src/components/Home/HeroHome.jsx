

import { motion } from "framer-motion";

export default function HeroHome() {
  return (
    <section className="relative  ">
      {/* Background */}
      <div className="relative h-screen bg-cover bg-center bg-[url('/heroimg.png')]">
        <div className="absolute inset-0 " />

        <div className="relative z-10 w-[90%]  mx-auto  lg:pt-96 xl:pt-52 pt-60">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className=""
          >
            <div className="inline-flex items-center rounded-full bg-white md:px-4 px-2 py-2 md:text-xs text-[10px] text-[#131A20]  font-medium shadow">
              ⭐⭐⭐⭐⭐{" "}
              <span className="ml-2 font-bold">
                Klanten beoordelen ons met een 9.4
              </span>
            </div>

            <h1 className="mt-6 md:text-4xl text-2xl lg:text-6xl font-bold text-white ">
              Alles over hypotheken: <br />
              <span className="font-medium">
                berekenen, vergelijken en advies
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Bottom Cards */}
        <div className="absolute lg:-bottom-28   -bottom-96 left-0 right-0">
          <div className="w-[90%] mx-auto grid  lg:grid-cols-2  ">
            <motion.div
              whileHover={{ y: -8 }}
              className="relative  rounded-2xl bg-[#124981] xl:p-12 p-5 md:min-h-[330px] h-[230px] shadow-2xl"
            >
              <span className="inline-block rounded-full bg-white px-3 py-1 text-xs text-primary font-medium">
                Maximale hypotheek
              </span>

              <h2 className="mt-2  max-w-base md:text-3xl text-2xl font-medium text-white">
                Bereken de hoogte van jouw <br className="xl:block hidden" /> maximale hypotheek
              </h2>

              <button className="mt-5 rounded-full bg-[#FF6614] md:px-6 px-3 py-3 text-white md:text-base text-xs font-semibold hover:bg-orange-600 transition">
                Bereken je maximale hypotheek →
              </button>

              <img
                src="/herobg2.png"
                alt=""
                className="absolute bottom-0 right-0 2xl:h-[400px] object-contain xl:h-[250px]  lg:h-[190px] md:block hidden"
              />
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-2xl bg-white border-primary xl:p-12 p-5 border shadow-xl min-h-[230px]"
            >
              <span className="inline-block rounded-full bg-[#ECF0F5] px-3 py-1 text-xs text-primary font-medium">
                Maximale hypotheek
              </span>

              <h2 className="mt-2  max-w-base md:text-3xl text-2xl font-medium text-primary">
                Bereken jouw hypotheek
                <br /> maandlasten
              </h2>

              <button className="mt-5 rounded-full bg-[#FF6614]  font-semibold hover:bg-orange-600 transition   md:px-6 px-3 py-3 text-white md:text-base text-xs">
                Bereken je maandlasten →
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="lg:h-44 h-96" />
    </section>
  );
}
