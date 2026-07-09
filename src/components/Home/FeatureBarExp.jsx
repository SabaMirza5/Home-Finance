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

export default function FeatureBarExp() {
  return (
    <div className=" lg:w-[60%] w-[90%] mx-auto py-8">
      <div className=" ">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Hoe bereken je jouw maximale hypotheek <br /> en maandlasten?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            De maandlasten van een hypotheek worden vervolgens bepaald door het
            geleende bedrag, de hypotheekrente en de looptijd van de hypotheek,
            die doorgaans een standaard van 30 jaar heeft, maar ook korter
            gekozen kan worden. Een kortere looptijd resulteert in hogere
            maandlasten, maar lagere totale rentekosten over de gehele periode.
            Wist u dat naast rente en aflossing ook bijkomende kosten zoals
            opstalverzekering, onroerendezaakbelasting (OZB) en de kosten voor
            nutsvoorzieningen meegenomen moeten worden in een realistische
            inschatting van je totale maandelijkse woonlasten?
            <br /> <br />
            Potentiële woningkopers kunnen een indicatieve berekening van hun
            maximale hypotheek en maandlasten vaak binnen één minuut krijgen via
            een online hypotheek calculator, door het invoeren van primaire
            inkomstenbron, bruto jaarsalaris, leeftijd, partnerinkomen en
            lopende leningen. Voor een gedetailleerd en persoonlijk advies is
            het raadzaam een hypotheekadviseur te raadplegen, die alle factoren
            en jouw persoonlijke situatie meeneemt om de gewenste en best
            passende hypotheekconstructie vast te stellen. Voor het berekenen
            van jouw maximale hypotheek en de bijbehorende maandlasten zijn
            diverse financiële en persoonlijke factoren van cruciaal belang.
            Jouw maximale hypotheekbedrag is primair afhankelijk van je bruto
            jaarsalaris en eventueel het partnerinkomen, maar ook van
            bestaande lopende leningen en andere financiële verplichtingen, die
            je leencapaciteit verlagen. Voor ondernemers wordt het gemiddelde
            jaarinkomen over de laatste drie jaar als uitgangspunt genomen,
            waarbij het inkomen van het laatste jaar niet overschreden mag
            worden. <br /> <br />
            De marktwaarde van de beoogde woning, vastgesteld via
            een taxatierapport, is eveneens bepalend voor het maximaal te lenen
            bedrag, evenals de actuele hypotheekrente en de gekozen rentevaste
            periode, een rentevaste periode van 10 jaar of langer kan een hogere
            maximale hypotheek mogelijk maken, omdat de bank dan met de
            werkelijke rente toetst in plaats van een hogere fictieve
            toetsrente. Sinds 2024 (en dus ook in 2025) speelt zelfs
            het energielabel van de woning een rol in de maximale
            hypotheekberekening, waarbij een beter energielabel kan leiden tot
            een hogere leencapaciteit.
          </p>
        </div>
      </div>

      <div className=" md:mt-20 mt-10">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Welke soorten hypotheken zijn er in Nederland?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            In Nederland zijn er diverse soorten hypotheken beschikbaar, waarbij
            de annuïteitenhypotheek en lineaire hypotheek de meest voorkomende
            en populaire vormen zijn, zeker sinds nieuwe fiscale regels. Voor
            het recht op hypotheekrenteaftrek op nieuwe leningen, afgesloten
            vanaf 1 januari 2013, is het verplicht om te kiezen voor een van
            deze twee vormen, waarbij de hypotheek in maximaal 360 maanden (30
            jaar) volledig annuïtair of lineair moet worden afgelost.
            <br /> <br />
            De annuïteitenhypotheek kenmerkt zich door een vast bruto
            maandbedrag gedurende de rentevaste periode, waarin u in het begin
            meer rente en minder aflossing betaalt, en dit na verloop van tijd
            omdraait. Bij een lineaire hypotheek betaalt u gedurende de looptijd
            elke maand een vast bedrag aan aflossing, plus de steeds lager
            wordende rente over de resterende schuld, waardoor uw bruto
            maandlasten geleidelijk dalen. Naast deze twee hoofdtypen bestaan er
            in Nederland ook nog andere hypotheekvormen, vaak afgesloten vóór
            2013. De aflossingsvrije hypotheek is daarvan een prominent
            voorbeeld; hierbij betaalt u tijdens de looptijd alleen rente en
            lost u niets af op de hoofdsom. Meer dan een miljoen Nederlandse
            huiseigenaren hebben nog een aflossingsvrije hypotheek. Nieuwe
            aflossingsvrije hypotheken zijn tegenwoordig vaak beperkt tot
            maximaal 50% van de woningwaarde en komen niet in aanmerking voor
            hypotheekrenteaftrek op de hoofdsom. Andere, minder gangbare of
            oudere hypotheekvormen zijn de bankspaarhypotheek,
            de spaarhypotheek, de levenhypotheek, de beleggingshypotheek en
            de hybride hypotheek. Daarnaast zijn er specifieke hypotheken voor
            bepaalde situaties, zoals de overbruggingshypotheek, die tijdelijk
            de aankoop van een nieuwe woning financiert terwijl de oude woning
            nog niet is verkocht, en de seniorenhypotheek of verhuurhypotheek.
            Welke hypotheekvorm het beste bij u past, hangt sterk af van uw
            persoonlijke financiële situatie en woonwensen.
          </p>
        </div>
      </div>

      <div className="md:my-20 my-10 flex items-center justify-center md:mx-0 mx-5">
        <img src="./finance.png" alt="" />
      </div>

      <div className=" md:mt-20 mt-10">
        <h2 className=" md:text-3xl text-2xl font-semibold  text-primary ">
          Wat zijn de stappen bij het aanvragen van een hypotheek?
        </h2>
        <div className=" font-normal md:text-base text-xs text-[#131A20] mt-5">
          <p className="">
            Het aanvragen van een hypotheek is een gestructureerd proces dat uit
            meerdere cruciale stappen bestaat om de financiering van een woning
            te realiseren. Allereerst start het proces met een
            grondige oriëntatie en financiële analyse, waarbij u inzicht krijgt
            in uw hypotheekmogelijkheden en het maximaal leenbedrag dat past bij
            uw inkomen en financiële situatie. Vaak wordt dit gedaan in
            een inventarisatiegesprek met een hypotheekadviseur, die helpt bij
            het opstellen van een gedegen financieel plan en de keuze van de
            juiste hypotheekvorm. Na het vinden van de gewenste woning en de
            acceptatie van uw bod, volgt het tekenen van het voorlopig
            koopcontract, waarna de daadwerkelijke hypotheekaanvraag officieel
            van start gaat.
            <br /> <br />
            Deze aanvraag vereist het verzamelen van een uitgebreid pakket
            aan documenten, waaronder identificatiebewijzen, inkomensbewijzen
            (zoals salarisstroken en pensioenoverzichten), bankafschriften en
            een overzicht van uw vaste lasten en eventuele lopende leningen. De
            uitgebreide documentatie-eisen kunnen het proces vertragen, waardoor
            een goede voorbereiding cruciaal is. Een verplichte taxatie van de
            woning is nodig om de marktwaarde vast te stellen, wat de basis
            vormt voor de lening. De hypotheekverstrekker beoordeelt vervolgens
            uw kredietwaardigheid. Bij goedkeuring ontvangt u een
            hypotheekofferte met de voorwaarden, welke u dient te accepteren. De
            laatste stap is de notariële afhandeling, waarbij de hypotheekakte
            en leveringsakte bij de notaris worden ondertekend; pas dan gaat de
            hypotheekbetaling van start en is de woning officieel van u. Dit
            gehele proces, vanaf het tekenen van het koopcontract tot het
            rondkrijgen van de hypotheek, is doorgaans binnen 3 tot 4 weken
            geregeld. Een hypotheekaanvraag kan echter worden afgewezen om
            diverse redenen, zoals een slechte kredietgeschiedenis, onvoldoende
            inkomen, lage kredietscore, onvoldoende eigen vermogen of hoge
            schuldenlast, wat het belang van professionele begeleiding
            benadrukt.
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
