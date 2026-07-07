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

export default function HowItWork() {
  return (
    <div className=" w-[90%] 2xl:max-w-7xl mx-auto 2xl:pb-32 pb-12">
      <motion.div whileHover={{ y: -8 }} className=" ">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Wat is een hypotheek <br /> en hoe werkt het?
        </h2>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 font-normal md:text-base text-sm text-[#131A20] mt-5 leading-[180%]">
          <p className="">
            Een hypotheek is een essentiële financieringsvorm, oftewel een
            geldlening, die u afsluit bij een bank of andere financiële
            instelling specifiek voor de aankoop van een woning, waarbij
            diezelfde woning dient als onderpand voor de lening. Deze
            constructie maakt een hypotheek doorgaans de goedkoopste
            leenvorm met de laagste rentetarieven vergeleken met andere
            kredieten, zoals een persoonlijk krediet, vanwege de zekerheid die
            het onderpand de geldverstrekker biedt. Het is voor veel huiskopers
            de grootste financiële verplichting die zij aangaan, vaak met een
            lange looptijd van maximaal 30 jaar. De werking van een hypotheek is
            gebaseerd op een langetermijnovereenkomst waarbij u maandelijks
          </p>
          <p>
            een bedrag betaalt dat bestaat uit aflossing en hypotheekrente. Het
            geleende bedrag, de hypotheekschuld, neemt daardoor geleidelijk af.
            Voordat een hypotheek officieel van start gaat, zijn cruciale
            stappen vereist: een taxatie om de waarde van de woning te bepalen,
            en het passeren van de hypotheekakte bij de notaris, wat de lening
            juridisch vastlegt. Het onderpand, uw woning, is de kern van de
            zekerheid voor de bank: mocht u niet meer aan uw financiële
            verplichtingen kunnen voldoen, dan heeft de geldverstrekker het
            recht de woning via een executieverkoop te verkopen om de
            openstaande schuld te voldoen. Dit onderstreept het belang
            van inkomensstabiliteit en een weloverwogen financiële planning,
            zodat de{" "}
          </p>
          <p>
            maandlasten altijd draagbaar zijn. Wist u dat veel geldverstrekkers,
            waaronder ING, u toestaan om jaarlijks een deel van
            uw hypotheek boetevrij extra af te lossen, vaak tussen de 10% en 20%
            van de oorspronkelijke hoofdsom? Dit kan leiden tot aanzienlijke
            besparingen op de totale rentekosten.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
