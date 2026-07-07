import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    question:
      "Wat zijn de laatste hypotheekrente wijzigingen?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  },
  {
    question: "Wat is de nationale hypotheek garantie?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo, dolore.",
  },
  {
    question: "Hypotheek aflossen of sparen?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, quas.",
  },
  {
    question: "Wat is de beste hypotheekverstrekker?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, laborum.",
  },
];

export default function FaqSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="2xl:py-36 py-20 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="bg-[#FFF6F2] overflow-x-hidden md:rounded-bl-[120px] rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            {/* Left */}
            <div className="md:py-20 py-5  md:px-24 px-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-blue-100 px-3 py-1 rounded-full">
                FAQ
              </span>

              <h2 className="md:text-4xl text-2xl font-bold text-[#0D3B79] mt-2 leading-tight">
                Veelgestelde vragen
                <br />
                over hypotheken
              </h2>

              <div className="mt-3 space-y-2">
                {faqs.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-[#E7DAD3]"
                  >
                    <button
                      onClick={() =>
                        setActive(active === index ? null : index)
                      }
                      className="w-full flex justify-between items-center py-5 text-left"
                    >
                      <span className="text-[#1B3B6F] font-medium">
                        {item.question}
                      </span>

                      <motion.div
                        animate={{ rotate: active === index ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-orange-400"
                      >
                        {active === index ? (
                          <FiChevronUp size={20} />
                        ) : (
                          <FiChevronDown size={20} />
                        )}
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {active === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-gray-500 leading-7">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end self-end"
            >
              <img
                src="./faq.png"
                alt="FAQ"
                className="max-h-[520px] object-contain"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}