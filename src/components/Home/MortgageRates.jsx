import { motion } from "framer-motion";
import { IoMdArrowDropright } from "react-icons/io";

const rates = [
  { name: "Rabobank", logo: "/one.png", rate: "3,83%" },
  { name: "SNS", logo: "/two.png", rate: "3,83%" },
  { name: "Centraal Beheer", logo: "/three.png", rate: "3,83%" },
  { name: "Florius", logo: "/four.png", rate: "3,83%" },
  { name: "ABN AMRO", logo: "/five.png", rate: "3,83%" },
  { name: "Nationale Nederlanden", logo: "/six.png", rate: "3,83%" },
];
export default function MortgageRates() {
  return (
    <section className="bg-white 2xl:py-32 py-20">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-[340px_1fr] gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
           <span className="inline-block rounded-full bg-[#ECF0F5] px-3 py-1 text-xs text-primary font-medium">
Meer dan 50 aanbieders               </span>
          <h2 className="mt-4 md:text-4xl text-xl font-bold leading-tight text-[#0F4A8A]">
            De meest actuele
            <br  className="md:block hidden"/>
            hypotheekrentes in
              <br  className="md:block hidden"/>
            Nederland
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-5 rounded-full bg-[#FF6614]  font-semibold hover:bg-orange-600 transition   md:px-6 px-3 py-3 text-white md:text-base text-xs"
          >
            Alle hypotheekrentes vergelijken →
          </motion.button>


        
        </motion.div>
        <div>
          <div className="space-y-3">
            {rates.map((i, n) => (
              <motion.div
                key={i.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.08 }}
                whileHover={{ y: -3 }}
                className="flex items-center justify-between rounded-md border border-orange-100 bg-[#FFF6F2] px-5 py-4 md:flex-row flex-col md:gap-0 gap-5"
              >
                <div className="flex items-center gap-4">
                  <img src={i.logo} alt={i.name} className="h-7" />
                  <span className="rounded-full bg-primary px-3 py-1 text-xs text-white">
                    {i.rate}
                  </span>
                </div>
                <button className="text-sm hover:text-orange-500 flex items-center gap-2">
                   Meer over {i.name} <IoMdArrowDropright />
                </button>
              </motion.div>
            ))}
          </div>
          <div className="flex items-center text-center justify-center mt-8 gap-2">
 <p className="text-center text-sm">
            Benieuwd naar alle hypotheekrentes?{" "}  &nbsp;
            <a href="#" className="font-semibold text-[#0F4A8A]">
              Bekijk alle hypotheekrentes 
            </a>
          </p>
            <IoMdArrowDropright className="text-orange-400" />
          </div>
         
        </div>
      </div>
    </section>
  );
}
