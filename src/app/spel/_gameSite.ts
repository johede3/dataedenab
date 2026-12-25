import { lowTideDetails, lowTideHero, lowTidePath } from "./_lowTide";

// Standalone HTML keeps the game help pages independent of the agency analytics layout.
const game = "/spel/paws-and-go";
const style = `
:root{color-scheme:light;--ink:#112f40;--teal:#00685e;--gold:#ffcb35;--paper:#fff8e6}
*{box-sizing:border-box}html{scroll-padding-top:20px}body{margin:0;color:var(--ink);background:var(--paper);font:17px/1.6 ui-rounded,"Avenir Next",system-ui,sans-serif}
main,nav,footer{max-width:1060px;width:90%;margin:auto}nav,footer,.links{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
nav{padding:22px 0}a{color:var(--teal);font-weight:750;text-underline-offset:4px}nav a{text-decoration:none;color:var(--ink)}
a:hover,summary:hover{text-decoration:underline}a:focus-visible,summary:focus-visible{outline:3px solid #1770bf;outline-offset:4px}
.brand{font-size:21px;font-weight:950;letter-spacing:-.7px}.brand span{color:var(--teal)}
.lang{font-size:15px;text-decoration:underline}.hero{background:var(--ink);border-radius:26px;overflow:hidden;display:grid;grid-template-columns:47% 53%;color:white;box-shadow:0 6px 0 #09202c}
.hero img{height:100%;width:100%;object-fit:cover;min-height:290px;object-position:55% center}
.intro{padding:clamp(24px,4vw,48px);align-self:center}.intro p{margin:12px 0 24px;color:#e3f3f6;max-width:35ch}
h1,h2,h3{font-weight:900;line-height:1.07;letter-spacing:-.045em;margin:0}h1{font-size:clamp(38px,5.1vw,65px)}h2{font-size:clamp(30px,4vw,43px)}h3{font-size:22px;letter-spacing:-.02em;margin-top:27px}
.tag{display:block;color:#89edda;font-size:13px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;margin-bottom:12px}
.button{background:var(--gold);color:var(--ink);padding:11px 20px;display:inline-block;border-radius:30px;text-decoration:none}
.links{justify-content:flex-start;gap:20px;font-size:16px}.links a:not(.button){color:white}
section{max-width:770px;margin:58px auto}summary{cursor:pointer;line-height:1.4;padding:18px 0;font-weight:750;font-size:18px}details{border-bottom:1px solid #c7c7b5}details:first-of-type{margin-top:14px}
p{margin:.65em 0 1.1em}details p{margin-top:0}.contact{background:#cdf6e8;padding:22px 26px;border-radius:18px;margin-top:28px;overflow-wrap:anywhere}
.contact h3{margin:0}.contact p:last-child{margin-bottom:0}#privacy{border-top:3px solid var(--ink);padding-top:48px}.date,footer{font-size:14px;color:#425b62}footer{border-top:1px solid #c7c7b5;margin-top:55px;padding:22px 0 38px}
@media(max-width:850px){.hero{grid-template-columns:1fr}.hero img{grid-row:1;aspect-ratio:2/1;min-height:0}.intro p{max-width:50ch}section{margin:40px auto}.brand{font-size:18px}.intro{padding:25px}nav{padding:16px 0}.links{gap:14px}}
@media(max-width:380px){.intro{padding:20px}body{font-size:16px}.contact{padding:19px}}
`;

const tideStyle = `
.hero + .tide{margin-top:32px}.tide h2{font-size:clamp(38px,5.1vw,65px)}
.water{min-height:290px;position:relative}.water svg{position:absolute;inset:0}
@media(max-width:850px){.water{grid-row:1;aspect-ratio:1.75;min-height:0}}
@media(max-width:420px){.tide .links{flex-wrap:wrap}}
`;

export function gamesPage(english: boolean, detail: boolean | "low-tide") {
  const t = (sv: string, en: string) => (english ? en : sv);
  const tide = detail === "low-tide";
  const path = tide ? lowTidePath : detail ? game : "/spel";
  const local = english ? "/en" : "";
  const title = tide
    ? t("Boat Jam: Escape the Bay – Spelhjälp och integritet", "Boat Jam: Escape the Bay – Game help and privacy")
    : detail
    ? t("Paws & Go – Support och integritet", "Paws & Go – Support and privacy")
    : t("Spel från Dataeden", "Games by Dataeden");
  const description = tide
    ? t("Spelhjälp, support och integritetspolicy för båtpusslet Boat Jam: Escape the Bay.", "Game help, support and privacy for the Boat Jam: Escape the Bay boat puzzle.")
    : !detail
    ? t("Spelhjälp och integritet för Paws &amp; Go och Boat Jam: Escape the Bay.", "Game help and privacy for Paws &amp; Go and Boat Jam: Escape the Bay.")
    : t(
    "Frys tiden och hjälp Bosse över gatan. Hitta speltips, support och integritetspolicy för Paws & Go.",
    "Freeze time and help Bosse cross the street. Find tips, support and the privacy policy for Paws & Go.",
  );
  const faq = [
    [
      t("Hur får jag hunden över gatan?", "How do I cross the street?"),
      t(
        "Håll fingret på bilen eller hunden för att frysa den. Släpp efter två sekunder så får den dubbel fart i två sekunder. På grönt går hunden själv om du inte håller kvar den. På senare banor behöver du bara börja gå innan det blir rött igen.",
        "Hold a car or dog to freeze it. Release after two seconds and it moves at double speed for two seconds. Dogs walk on green unless you hold them back. On later levels they just need to start before the light turns red again.",
      ),
    ],
    [
      t("Varför kan jag inte frysa samma figur igen?", "Why can’t I freeze the same character again?"),
      t(
        "På frostbanor håller ett grepp i högst tre sekunder. När den lila ringen räknat ner i 1,5 sekunder är figuren redo igen. Under tiden kan du frysa en annan figur. Länkade bilar delar väntetiden.",
        "On frost levels a freeze lasts up to three seconds. Wait for the purple ring to count down 1.5 seconds before freezing the same character again. You can freeze another character in the meantime. Linked cars share this cooldown.",
      ),
    ],
    [
      t("Jag har fastnat. Kan jag få en ledtråd?", "I’m stuck. Can I get a hint?"),
      t(
        "Efter tre missar på samma bana kan du välja Visa hur och se en lösning i halvfart. I inställningarna kan du också välja lugnare tempo och tryckläge. Du kan fortfarande få tre stjärnor.",
        "After three misses on the same level, watch the example at half speed. You can also slow down gameplay or switch to tap controls in Settings and still earn three stars.",
      ),
    ],
    [
      t("Vad gör jag med stjärnorna?", "What are stars for?"),
      t(
        "Vid 15 stjärnor flyttar Doris in. Öppna hundhemmet genom att trycka på hunden på startskärmen. Vid 60 av 75 stjärnor i ett område öppnas en bonusbana. Du behåller alltid dina stjärnor.",
        "Doris joins you at 15 stars. Tap the dog on the home screen to open the Kennel. Collect 60 of 75 stars in an area to unlock its bonus level. You always keep your stars.",
      ),
    ],
    [
      t("Kan jag flytta mina framsteg till en annan mobil?", "Can I move my progress to another phone?"),
      t(
        "Spelet har ingen egen molnsynkning. Radera inte spelet som ett felsökningssteg. Det tar bort dina lokala framsteg. Eventuella köp kan återställas i butiken med samma Apple-konto.",
        "The game has no built-in cloud sync. Avoid deleting it to troubleshoot, as this removes local progress. If you have purchases, restore them in the shop with the same Apple Account.",
      ),
    ],
  ];
  const support = `<section id="support"><h2>${t("Hjälp på vägen", "Help along the way")}</h2>
  ${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}
  <div class="contact"><h3>${t("Behöver du mer hjälp?", "Still need help?")}</h3>
  <p>${t(
    "Berätta vilken bana du spelar, vilken iPhone du har och vad som hände. Utelämna personliga uppgifter i skärmbilder.",
    "Tell us the level number, your iPhone model and what happened. Leave personal information out of screenshots.",
  )}</p>
  <a href="mailto:johannes@dataeden.se?subject=Paws%20%26%20Go">johannes@dataeden.se</a></div></section>`;
  const policy = `<section id="privacy"><h2>${t(
    "Integritetspolicy",
    "Privacy policy",
  )}</h2><p class="date">Paws &amp; Go · Dataeden AB · ${t("25 december 2026", "25 December 2026")}</p>
  <h3>${t("På din enhet", "On your device")}</h3>
  <p>${t(
    "Spelet kräver inget konto. Dina framsteg, hundnamn, val, inställningar och spelstatistik sparas på din enhet så att du kan fortsätta spela. Dataeden AB samlar inte in dessa uppgifter och delar eller säljer dem inte. Du kan ändra namn i hundhemmet. Raderar du appen tas den lokala sparfilen bort. Eventuella säkerhetskopior hanteras i dina Apple-inställningar.",
    "No account is required. Progress, dog names, selections, settings and play statistics stay on your device so you can continue playing. Dataeden AB does not collect, share or sell these records. You can edit names in the Kennel. Deleting the app removes the local save. Manage any device backups in your Apple settings.",
  )}</p>
  <h3>${t("Annonser och dina val", "Ads and your choices")}</h3>
  <p>${t(
    "Från och med bygge 5 kan Paws &amp; Go visa annonser från Google AdMob mellan banor och erbjuda en frivillig video för en extra återspolning eller en provrunda. Tidigare byggen använder bara egna förhandsvisningar. Reklamfritt och Stjärnklubben tar bort alla annonser. Alla banor går att spela utan köp.",
    "Starting with build 5, Paws &amp; Go can show Google AdMob ads between levels and offer an optional video for an extra rewind or a trial round. Earlier builds only show in-game previews. Remove Ads and Star Club both remove all ads. All levels are playable without a purchase.",
  )}</p>
  <p>${t(
    "Google kan behandla IP-adress och ungefärlig plats, enhetsidentifierare, annonsvisningar och interaktioner, samt prestanda-, krasch- och andra diagnostikuppgifter. Uppgifterna används för att hantera integritetsval, leverera och mäta annonser, upptäcka ogiltig trafik och förbättra tjänsterna. Spelet begär inte personanpassade annonser eller åtkomst till din exakta position. Vi skickar inte hundnamn eller sparade spelresultat till Google.",
    "Google may process your IP address and approximate location, device identifiers, ad views and interactions, performance information, crash logs and other diagnostics. This helps manage privacy choices, deliver and measure ads, detect invalid traffic and improve services. The game does not request personalized ads or access to precise location. We do not send pet names or saved scores to Google.",
  )}</p>
  <p>${t(
    "Där samtycke efterfrågas kan du godkänna, neka eller ändra dina val. Öppna Inställningar → Annonsval i spelet när alternativet visas. Du kan fortsätta spela även om du nekar. Använd Rapportera en annons i Inställningar för att kontakta oss om en olämplig annons.",
    "Where consent is requested, you can accept, decline or change your choices. Open Settings → Ad privacy options in the game when available. You can keep playing if you decline. Use Report an ad in Settings to contact us about inappropriate content.",
  )} <a href="https://policies.google.com/technologies/partner-sites?hl=${t("sv","en")}">${t("Så använder Google uppgifter", "How Google uses data")}</a> · <a href="https://policies.google.com/privacy?hl=${t("sv","en")}">${t("Googles integritetspolicy","Google’s privacy policy")}</a></p>
  <h3>${t("Köp", "Purchases")}</h3>
  <p>${t(
    "Apple hanterar betalningar och återställningar. Spelet läser köpstatus via StoreKit för att låsa upp innehåll och stänga av annonser. Vi får inte dina kortuppgifter.",
    "Apple handles purchases and restores. The game checks purchase status with StoreKit to unlock content and disable ads. We do not receive your card details.",
  )} <a href="https://www.apple.com/${t("se/", "")}legal/privacy/">${t(
    "Apples integritetspolicy",
    "Apple’s privacy policy",
  )}</a></p>
  <h3>${t("Webbplats och support", "Website and support")}</h3>
  <p>${t(
    "De här spelsidorna använder inga spårningskakor eller analysverktyg. Webbhotellet behandlar tekniska uppgifter som IP-adress för att leverera och skydda sidan. Om du mejlar använder Dataeden AB din adress och det du skickar för att hjälpa dig. Mejlen sparas bara så länge ärendet kräver eller så länge lag kräver det.",
    "These game pages use no tracking cookies or analytics tools. The web host processes technical information such as IP addresses to serve and protect the site. If you email us, Dataeden AB uses your address and what you send to help you. We keep correspondence only as long as needed for support or required by law.",
  )}</p>
  <p>${t(
    "Kontakta Dataeden AB för frågor, tillgång, rättelse eller radering av uppgifter du skickat till supporten.",
    "Contact Dataeden AB about privacy or to access, correct or delete information sent to support.",
  )} <a href="mailto:johannes@dataeden.se">johannes@dataeden.se</a></p></section>`;
  const pawsHero = `<div class="hero"><div class="intro"><span class="tag">iPhone · ${t(
    "Trafikpussel",
    "Traffic puzzles",
  )}</span><h1>Paws &amp; Go</h1>
  <p>${t(
    "Bosse ser sin matskål på andra sidan gatan. Stoppar du bilen eller hunden?",
    "Bosse can see his food bowl across the street. Do you stop the car or the dog?",
  )}</p>
  <div class="links"><a class="button" href="${detail ? "#support" : game + local}">${
    detail ? t("Spelhjälp", "Get help") : t("Om spelet", "Explore the game")
  } →</a><a href="${detail ? "" : game + local}#privacy">${t("Integritet", "Privacy")}</a></div></div>
  <img src="/spel/bosse.jpg" width="1320" height="743" alt="${t(
    "Bosse springer över vägen medan bilen står fryst.",
    "Bosse crossing the road while a car is frozen in time.",
  )}"></div>`;
  const html = `<!doctype html><html lang="${t(
    "sv",
    "en",
  )}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Dataeden AB</title><meta name="description" content="${description}">
  <link rel="canonical" href="https://dataeden.se${path}${local}"><link rel="alternate" hreflang="sv" href="https://dataeden.se${path}"><link rel="alternate" hreflang="en" href="https://dataeden.se${path}/en">
  ${tide ? "" : '<meta property="og:image" content="https://dataeden.se/spel/bosse.jpg"><link rel="icon" href="/spel/paws-icon.jpg">'}<style>${style}${detail === true ? "" : tideStyle}</style></head>
  <body><nav><a class="brand" href="/spel${local}">Dataeden <span>/ ${t(
    "Spel",
    "Games",
  )}</span></a><a class="lang" href="${path}${t("/en", "")}" hreflang="${t("en", "sv")}">${t(
    "English",
    "Svenska",
  )}</a></nav>
  <main>${tide ? lowTideHero(english, true) + lowTideDetails(english) : pawsHero + (detail ? support + policy : lowTideHero(english, false))}</main><footer><span>© 2026 Dataeden AB</span><a href="mailto:johannes@dataeden.se">johannes@dataeden.se</a></footer></body></html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
    },
  });
}
