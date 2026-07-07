
import { motion } from "framer-motion";

export default function NewsletterSecFooter() {
  return (
    <section className="   relative z-20 translate-y-20   ">
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-gray-200 bg-primary"
        >
          <div className="flex items-center md:flex-row flex-col">

            {/* LEFT CONTENT */}
            <div className="md:p-12 p-4 2xl:p-12 md:w-[60%]  w-full">

              <span className="inline-flex rounded-full bg-[#EEF6FF] px-4 py-2 text-xs font-semibold text-[#124981]">
                Meld je aan voor de nieuwsbrief
              </span>

              <h2 className="mt-5 2xl:text-4xl md:text-3xl text-xl font-bold text-white leading-tight">
                Hypotheek-updates in je mailbox.
                <br />
                Helemaal gratis!
              </h2>

              <p className="mt-5 text-white md:leading-7 max-w-lg md:text-base text-sm">
                Houd de ontwikkelingen rondom rentes, hypotheken,
                sparen of lenen in de gaten met onze overzichtelijke updates.
              </p>

              <div className="mt-8 flex  flex-row ">
                <input
                  type="email"
                  placeholder="Vul hier je e-mailadres in..."
                  className="flex-1 md:h-14 h-12 rounded-l-lg  border border-gray-200 md:px-5 px-2 md:text-base text-sm outline-none focus:border-orange-500"
                />

                <button className="md:h-14 h-12 md:text-base text-[10px] rounded-r-lg bg-[#FF6B18] md:px-8 px-2 font-semibold text-white hover:bg-orange-600 transition">
                  Meld je aan 
                </button>
              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center lg:justify-end self-end md:w-[40%] w-full" >
              <img
                src="./newsletter.png"
                alt="Newsletter"
                className="h-full object-contain"
              />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}