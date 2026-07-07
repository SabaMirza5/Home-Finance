import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const popularLinks = [
  "Hypotheekrente vergelijken",
  "Leningen vergelijken",
  "Hypotheek berekenen",
  "Maandlasten hypotheek berekenen",
  "Maximale lening berekenen",
  "Deposito's vergelijken",
  "Kapitaalmarktrente",
  "Lening berekenen",
];

export default function Footer() {
  return (
    <footer className="bg-[#ECF0F5]  pt-36 pb-8  ">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid lg:grid-cols-3 gap-16">

          {/* ================= LEFT ================= */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Logo */}

         <motion.div
              whileHover={{ scale: 1.05 }}
              className=" cursor-pointer mb-3"
            >
              <img src="/logofooter.png" alt="logo" />
            </motion.div>

            {/* Address */}

            <div className="space-y-4 text-[#2f2f2f]">

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt
                  className="text-primary mt-1"
                  size={18}
                />

                <div>
                  <p>Hertogstraat 131</p>
                  <p>6511 RZ Nijmegen</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt
                  className="text-primary"
                  size={16}
                />

                <span>088 2277 344</span>
              </div>

            </div>

            {/* Facebook */}

            <div className="mt-8">
              <motion.a
                whileHover={{
                  scale: 1.1,
                  rotate: -5,
                }}
                whileTap={{
                  scale: 0.9,
                }}
                href="#"
                className="w-10 h-10 rounded bg-primary text-white flex items-center justify-center"
              >
                <FaFacebookF />
              </motion.a>
            </div>

          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="md:text-2xl text-lg font-bold text-[#131A20] md:mb-8 mb-2">
              Populair op HomeFinance.nl
            </h3>

            <ul className="md:space-y-4 space-y-2">
              {popularLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                >
                  <a
                    href="#"
                    className="text-primary hover:text-orange-500 transition-colors duration-300 md:text-base text-sm"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* ================= RIGHT ================= */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="md:text-2xl text-lg font-bold text-[#131A20] md:mb-8 mb-2">
              Over Homefinance.nl
            </h3>

            <p className="text-[#131A20] m:leading-8 leading-4 md:text-base text-xs">
              Homefinance.nl is dé Nederlandse website voor het berekenen van je
              hypotheek. Onze website biedt uitgebreide tools en informatie die
              je helpen bij het maken van de beste keuzes voor jouw hypotheek.
              Met onze handige hypotheekberekenaar kun je snel en eenvoudig de
              maandelijkse lasten van verschillende hypotheekopties berekenen.
              Hierbij wordt rekening gehouden met essentiële factoren zoals het
              leenbedrag, de rentevoet en de looptijd van de hypotheek.
              Bezoekers kunnen zo direct inzicht krijgen in hun
              hypotheekmogelijkheden en de financiële gevolgen ervan.
            </p>

            {/* Award */}

            <motion.div
              whileHover={{ scale: 1.04 }}
              className="flex items-center gap-4 mt-8 md:flex-row flex-col"
            >
              <motion.div
              whileHover={{ scale: 1.05 }}
              className=" cursor-pointer mb-3"
            >
              <img src="/logofootergovt.png" alt="logo" />
            </motion.div>

              <p className="text-[#131A20] leading-7 md:text-base text-sm font-medium">
                Genomineerd voor Website van het jaar Financieel
                <br  className="md:block hidden"/>
                2023, 2024 en 2025
              </p>
            </motion.div>
          </motion.div>

        </div>

        {/* ================= BOTTOM STARTS IN PART 3 ================= */}
                {/* ================= BOTTOM ================= */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 border-t border-gray-300 pt-8"
        >
          {/* Copyright & Links */}

          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

            <p className="text-[#131A20] text-sm font-normal text-center lg:text-left">
              Copyright © 2003 - 2025 Finckers B.V. All rights reserved
            </p>

            <div className="flex flex-wrap justify-center md:gap-6 gap-2 text-base font-medium text-primary">

              {[
                "Disclaimer",
                "Over ons",
                "Cookies",
                "Toegankelijkheidsverklaring",
                "Contact",
                "Sitemap",
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{
                    y: -2,
                    color: "#f97316",
                  }}
                  className="text-[#1d4d8b] transition-colors duration-300"
                >
                  {item}
                </motion.a>
              ))}

            </div>
          </div>

          {/* Disclaimer */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="mt-8 md:text-sm text-xs  md:leading-7 leading-5 text-gray-500 font-normal"
          >
            Deze site is gemaakt en wordt onderhouden door Finckers BV uit
            Nijmegen (verder: Finckers). Hierbij wordt alleen gebruik gemaakt
            van bronnen, die wij betrouwbaar achten. Bij de samenstelling van
            de inhoud van de site is de nodige zorgvuldigheid in acht genomen.
            Finckers aanvaardt geen enkele aansprakelijkheid voor het geval de
            op deze site vermelde gegevens, berekeningen of prognoses
            onjuistheden bevatten. Aan de gegevens kunnen geen rechten worden
            ontleend.
          </motion.p>

        </motion.div>

      </div>
    </footer>
  );
}