import { motion } from "framer-motion";
import { FaCheck, FaComments } from "react-icons/fa";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

const features = [
  {
    title: "Uitgebreid en actueel",
    text: "waarbij we naast de rente ook naar de voorwaarden kijken.",
  },
  {
    title: "Onafhankelijk en deskundig advies",
    text: "zodat je weloverwogen keuzes maakt in het hele hypotheekproces.",
  },
  {
    title: "Handige kennisbank",
    text: "die complexe wereld van hypotheken eenvoudig uitleggen.",
  },
];

export default function FeaturesBar() {
  return (
    <section className=" md:pt-[90px] pt-10  w-[90%]  mx-auto">
      <div className=" ">
        <div className="grid lg:grid-cols-[1fr_280px]   gap-11 items-center">
          {/* LEFT */}

          <div className="grid xl:grid-cols-3  2xl:gap-44 gap-10 ">
            {features.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -5 }}
                className="relative"
              >
                {/* Divider */}

                {index !== 2 && (
                  <div className="hidden xl:block absolute right-[-18px] top-3 h-12 w-px bg-primary" />
                )}

                <div className="flex gap-4">
                  {/* Icon */}

                  <div className="w-7 h-7 rounded-full border border-[#D0DBE6] flex items-center justify-center shrink-0">
                    <FaCheck className="text-[#FF6614] text-[11px]" />
                  </div>

                  {/* Text */}

                  <div>
                    <h4 className="font-semibold text-primary text-base">
                      {item.title}
                    </h4>

                    <p className="text-[#131A20] font-normal text-sm mt-1.5 leading-[150%]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT CARD */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            transition={{
              duration: 0.4,
            }}
            className="bg-white rounded-[40px] shadow-2xl p-4 mt-10"
          >
            <div className="flex items-center gap-3">
              <img src="./helpingnode.png" alt="" />

              <div>
                <h3 className="font-normal text-base text-[#131A20]">
                  Direct hulp nodig?
                </h3>
              </div>
            </div>

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="mt-3 w-full rounded-full bg-[#27AE60] hover:bg-green-600 transition text-white py-3 font-normal text-base flex items-center justify-center gap-2"
            >
              <FaComments size={13} />
              Stel je vraag
            </motion.button>

            <p className="text-xs  font-normal text-center text-[#131A20] mt-4">
              Powered by ElevenLabs Agents
            </p>
          </motion.div>
        </div>
        <div className="flex items-center justify-center  2xl:w-[70%] lg:w-[90%] w-full  mx-auto">
          <div className="flex items-center  w-full justify-between xl:gap-48 gap-10 mt-32 lg:flex-row flex-col">
            <motion.div whileHover={{ y: -8 }} className=" lg:w-[70%] w-full">
              <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
                <span className="font-bold"> Wij helpen je</span>
                alles te begrijpen over het <br className="2xl:block hidden" />{" "}
                berekenen, vergelijken en aanvragen
              </h2>

              <p className="font-normal md:text-base text-sm text-[#131A20] mt-3 leading-[180%]">
                Een <span className="font-bold">hypotheek</span> is een lening
                die je afsluit voor de aankoop van een woning, waarbij de woning
                als onderpand dient. Het is vaak de grootste lening die u je in
                jouw leven zult aangaan, en op HomeFinance.nl helpen wij je
                alles te begrijpen over het berekenen, vergelijken en aanvragen
                ervan, inclusief de rol van rente, de verschillende
                hypotheekvormen en benodigde verzekeringen.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -8 }} className="lg:w-[30%] w-full">
              <img src="./Banner.png" alt="" className="w-full h-full" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
