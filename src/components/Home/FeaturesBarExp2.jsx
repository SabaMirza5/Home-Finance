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

export default function FeaturesBarExp2() {
  return (
    <div className=" lg:w-[60%] w-[90%] mx-auto py-8">
      <div className=" ">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Wat is een ING hypotheek en wat zijn de voordelen?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            Een ING hypotheek is een woonlening die wordt aangeboden door de ING
            bank, een van de grootste financiële instellingen in Nederland, en
            onderscheidt zich door een uitgebreid aanbod van hypotheekvormen en
            specifieke voordelen die klanten kunnen benutten. De ING biedt een
            diversiteit aan hypotheekvormen, waaronder de annuïteitenhypotheek,
            lineaire hypotheek, aflossingsvrije hypotheek,
            overbruggingshypotheek, bankspaarhypotheek en spaarhypotheek.
            Klanten kunnen profiteren van een rentekorting, bijvoorbeeld wanneer
            zij een betaalrekening bij ING afnemen, en de bank biedt tevens
            goede verhuisvoorwaarden. Voor specifieke doelgroepen zoals senioren
            (57+) zijn er maatwerk mogelijkheden beschikbaar. Een ander
            belangrijk voordeel van een ING hypotheek is de mogelijkheid om
            boetevrij extra af te lossen, zoals eerder op deze pagina vermeld,
            vaak tot 10% of 20% van de oorspronkelijke hoofdsom per jaar, wat
            leidt tot aanzienlijke besparingen op de totale rentekosten. Het
            oversluiten van een bestaande ING hypotheek, of het omzetten van uw
            huidige ING hypotheek naar een andere vorm zoals een annuïteiten- of
            lineaire hypotheek, kan financiële rust en een betere hypotheekvorm
            opleveren, zelfs indien dit gepaard gaat met administratiekosten.
            Wist u dat een ING hypotheek ook een maximum van 3%
            annuleringskosten kent bij een gedaalde rente, wat u zekerheid biedt
            bij wijzigingen in de markt?
          </p>
        </div>
      </div>

      <div className=" md:mt-20 mt-10">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Hoe werkt een hypotheekverzekering en wanneer is deze nodig?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            Een hypotheekverzekering is een verzamelterm voor verzekeringen die
            specifiek zijn ontworpen om de financiële risico’s rondom
            uw hypotheek te mitigeren, zoals het wegvallen van inkomen door
            arbeidsongeschiktheid, werkloosheid of overlijden, waardoor
            uw hypotheeklasten gedekt blijven. De meest essentiële variant,
            de opstalverzekering (of woonhuisverzekering), is vrijwel altijd
            verplicht bij het afsluiten van een hypotheek, omdat de woning als
            onderpand dient en hiermee beschermd wordt tegen fysieke schade door
            bijvoorbeeld brand of storm. Dit wordt door alle
            hypotheekverstrekkers geëist om hun onderpand te beveiligen.
            <br /> <br />
            Andere belangrijke, maar vaak optionele, hypotheekverzekeringen zijn
            de overlijdensrisicoverzekering (ORV) en de woonlastenverzekering.
            Hoewel een ORV tot begin 2018 vaak verplicht was bij hypotheken met
            Nationale Hypotheek Garantie (NHG) boven 80% van de marktwaarde van
            de woning, en nog steeds geadviseerd kan worden voor senioren of bij
            hoge leningen, is deze voor de meeste nieuwe hypotheken
            tegenwoordig niet meer standaard verplicht, het is echter wel sterk
            aan te raden om de financiële zekerheid van uw nabestaanden te
            waarborgen, mocht u komen te overlijden voordat de hypotheek is
            afgelost. Een woonlastenverzekering, die uw maandlasten dekt bij
            inkomensverlies door arbeidsongeschiktheid of werkloosheid, is
            eveneens niet verplicht, maar kan u een belangrijke financiële
            buffer bieden en onnodige problemen voorkomen bij onverwachte
            omstandigheden.
          </p>
        </div>
      </div>

      <div className="md:my-20 my-10 flex items-center justify-center md:mx-0 mx-5">
        <img src="./finance.png" alt="" />
      </div>

      <div className=" md:mt-20 mt-10">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Waarom kiezen voor hypotheekadvies en begeleiding via HomeFinance?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            Kiezen voor hypotheekadvies en begeleiding via HomeFinance betekent
            dat u toegang krijgt tot een uitgebreid en onafhankelijk
            begeleidingstraject dat erg belangrijk is voor het afsluiten van de
            meest geschikte hypotheek. In een complexe hypotheekmarkt, waar de
            juiste keuze u wel tienduizenden euro’s verschil kan opleveren over
            de looptijd, biedt deskundig advies en volledige begeleiding van het
            eerste gesprek tot de notaris zekerheid en duidelijkheid. 
            <br /> <br />
            Bovendien wordt u ondersteund bij het vinden van passende
            verzekeringen . U kunt rekenen op een persoonlijke en professionele
            aanpak. <br /> <br />
            HomeFinance helpt u niet alleen met uw hypotheek. Dankzij onze
            partnerships kunnen wij u helpen met alle andere financiële zaken
            die bij een hypotheek komen kijken. Voor meer informatie over
            overige financiële zaken kunt u bij een van onze partners terecht.
            Kijk voor lening aanvragen op Lening.nl, hypotheekrente vergelijken
            op ActueleRentestanden.nl en auto leasen op Autolease.nl
          </p>
        </div>
      </div>

      <div className=" md:mt-20 mt-10">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Welke rol speelt rente bij jouw hypotheek?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            De rente speelt een fundamentele rol bij jouw hypotheek, het bepaalt
            niet alleen een groot deel van je maandlasten, maar ook de hoogte
            van de maximale hypotheek die je kunt lenen. Wanneer je een
            hypotheek afsluit, kies je een rentevaste periode, die kan variëren
            van 1 tot 30 jaar. Hoe langer deze periode is, hoe meer zekerheid je
            hebt over je vaste bruto hypotheeklasten, maar doorgaans betaal je
            hiervoor een iets hoger rentepercentage. Een korte rentevaste
            periode, met hypotheekrente die kan variëren (hypotheeklasten kunnen
            daardoor fluctueren), kan initieel weliswaar leiden tot een lagere
            rente, maar brengt het risico van stijgende maandlasten met zich
            mee. Voor de berekening van je maximale hypotheek is de gekozen
            rentevaste periode eveneens bepalend: voor leningen met een
            rentevastperiode van 10 jaar of langer mag met de werkelijke
            hypotheekrente worden getoetst, wat vaak resulteert in een hogere
            maximale hypotheek dan wanneer de hogere fictieve toetsrente van
            toepassing is. De totale hoeveelheid te betalen rente over de
            gehele looptijd van de hypotheek is een andere cruciale factor; een
            langere looptijd resulteert weliswaar in lagere maandlasten, maar
            ook in aanzienlijk hogere totale rentekosten over de gehele periode.
            Wist je dat je, bij een gestegen woningwaarde, vaak een lagere
            hypotheekrente kunt aanvragen bij je geldverstrekker door middel van
            een recent taxatierapport (maximaal 6 maanden oud), omdat het risico
            voor de bank afneemt?
          </p>
        </div>
      </div>
    </div>
  );
}
