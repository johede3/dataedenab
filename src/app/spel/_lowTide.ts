export const lowTidePath = "/spel/low-tide";

// The diagram shows the puzzle rule. Each boat moves in its arrow's direction.
const water = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 560 330" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;background:#128d9c">
  <defs>
    <linearGradient id="tide" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#55daca"/><stop offset="1" stop-color="#087699"/>
    </linearGradient>
    <pattern id="ripples" width="93" height="70" patternUnits="userSpaceOnUse">
      <path d="M8 16q7 5 15 0t15 0m14 36q6 4 14 0" fill="none" stroke="#dcfff8" stroke-opacity=".33" stroke-width="2.5" stroke-linecap="round"/>
    </pattern>
    <g id="boat" stroke-linejoin="round">
      <path d="M-39-29H4Q30-29 54 0Q30 29 4 29H-39Q-51 29-51 17V-17Q-51-29-39-29Z" stroke="#0a4158" stroke-width="12" fill="#0a4158"/>
      <path d="M-39-29H4Q30-29 54 0Q30 29 4 29H-39Q-51 29-51 17V-17Q-51-29-39-29Z" stroke="#fff9df" stroke-width="6" fill="currentColor"/>
      <path d="M-33-16V16" stroke="#12394b" stroke-width="7" stroke-opacity=".3" stroke-linecap="round"/>
      <path d="M-12 0H25M11-14L25 0 11 14" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
    </g>
  </defs>
  <rect width="560" height="330" fill="url(#tide)"/><rect width="560" height="330" fill="url(#ripples)"/>
  <rect x="36" y="24" width="488" height="282" rx="30" fill="#05617c" fill-opacity=".26" stroke="#dbfff7" stroke-opacity=".65" stroke-width="3"/>
  <g stroke="white" fill="none" stroke-linecap="round">
    <path d="M276 160H560" stroke-opacity=".66" stroke-dasharray="7 12" stroke-width="4"/>
    <path d="M398 148q-22 8-53 5m53 19q-22-8-53-5" stroke-width="4" opacity=".8"/>
  </g>
  <use href="#boat" transform="translate(130 93)" color="#f36149"/>
  <use href="#boat" transform="translate(130 226) rotate(-90)" color="#ffa221"/>
  <use href="#boat" transform="translate(246 160)" color="#935dd4"/>
  <use href="#boat" transform="translate(345 83) rotate(180)" color="#2a89eb"/>
  <use href="#boat" transform="translate(345 247) rotate(180)" color="#f36149"/>
  <use href="#boat" transform="translate(458 160)" color="#ffa221"/>
</svg>`;

export function lowTideHero(english: boolean, detail: boolean) {
  const t = (sv: string, en: string) => english ? en : sv;
  const href = detail ? "" : lowTidePath + (english ? "/en" : "");
  const heading = detail ? "h1" : "h2";
  return `<div class="hero tide"><div class="intro">
  <span class="tag">iPhone · ${t("Båtpussel", "Boat puzzle")}</span>
  <${heading}>Boat Jam: Escape the Bay</${heading}>
  <p>${t(
    "Ett drag kan öppna vägen för halva hamnen. Vilken båt skickar du ut först?",
    "One move can free half the harbor. Which boat will you send out first?",
  )}</p>
  <div class="links"><a class="button" href="${detail ? "#support" : href}">${detail ? t("Spelhjälp", "Get help") : t("Om spelet", "Explore the game")} →</a>
  <a href="${href}#privacy">${t("Integritet", "Privacy")}</a></div>
  </div><div class="water">${water}</div></div>`;
}

export function lowTideDetails(english: boolean) {
  const t = (sv: string, en: string) => english ? en : sv;
  return `<section id="support"><h2>${t("Spelhjälp", "Game help")}</h2>
  <details><summary>${t("Hur får jag ut båtarna?", "How do I clear the harbor?")}</summary><p>${t(
    "Tryck på en båt med fri väg i pilens riktning. Håll kvar fingret för att se vägen. Om två båtar blockerar varandra kan du lyfta en till kajen. Släpp ut den när vägen från den streckade platsen är fri.",
    "Tap a boat with a clear path in the direction of its arrow. Press and hold to preview the route. If two boats block each other, move one to the dock. Release it once the path from its outlined spot is clear.",
  )}</p></details>
  <details><summary>${t("Hur får jag fler ångringar?", "How do I get more undos?")}</summary><p>${t(
    "Varje ny bana du klarar ger en ångring tills du har tre. Du behåller saldot när du börjar om. Du kan alltid börja om gratis.",
    "Each new level you clear restores one undo, up to three. Restarting is free and keeps your remaining undos.",
  )}</p></details>
  <details><summary>${t("Hur återställer jag ett köp?", "How do I restore a purchase?")}</summary><p>${t(
    "Öppna Butik och köp i menyn och välj Återställ köp med samma Apple-konto som vid köpet.",
    "Open the shop (Butik och köp) in the menu and choose Återställ köp with the same Apple Account you used for your purchase.",
  )}</p></details>
  <div class="contact" id="report"><h3>${t("Support och annonsrapporter", "Support and ad reports")}</h3>
  <p>${t(
    "Beskriv vad som hände. Om du vill rapportera en annons hjälper det att ange annonsörens namn och ungefärlig tid. Ta bort privata uppgifter från skärmbilder.",
    "Tell us what happened. When reporting an ad, include the advertiser and approximate time if possible. Remove personal details from screenshots.",
  )}</p><a href="mailto:johannes@dataeden.se?subject=Boat%20Jam">johannes@dataeden.se</a></div></section>
  <section id="privacy"><h2>${t("Integritetspolicy", "Privacy policy")}</h2>
  <p class="date">Boat Jam: Escape the Bay · Dataeden AB · ${t("25 december 2026", "25 December 2026")} · <a hreflang="${t("en","sv")}" href="${lowTidePath}${t("/en","")}#privacy">${t("English","Svenska")}</a></p>
  ${t(
    "<h3>Spelet och din enhet</h3><p>Dataeden AB ansvarar för Boat Jam: Escape the Bay. Du kan spela utan konto. Dina banor, drag, ångringar, inställningar och tidpunkten för senaste annons sparas lokalt för att du ska kunna fortsätta spela och slippa täta reklamavbrott. Spelresultat skickas inte till Dataeden eller Google. Om du raderar appen försvinner den lokala sparningen. Apple kan hantera säkerhetskopior enligt dina inställningar.</p>",
    "<h3>Your device</h3><p>Dataeden AB is responsible for Boat Jam: Escape the Bay. You can play without an account. Progress, moves, undo credits, preferences and the time of the last ad are saved locally so you can resume play and avoid frequent ad breaks. Game results are not sent to Dataeden or Google. Deleting the app removes the local save. Apple may manage device backups according to your settings.</p>",
  )}
  ${t(
    "<h3>Annonser och samtycke</h3><p>Vi använder Google AdMob för annonser och Google User Messaging Platform för annonsval. Spelet begär icke-personanpassade annonser. Google och dess annonspartner kan behandla IP-adress, ungefärlig plats, enhetsidentifierare, annonsvisningar, interaktioner, prestanda, kraschloggar och annan diagnostik. Ändamålen är att visa och mäta annonser, hantera integritetsval, förbättra tjänsterna och motverka ogiltig trafik. Vi begär inte din exakta position.</p>",
    "<h3>Ads and consent</h3><p>We use Google AdMob for ads and Google User Messaging Platform for privacy choices. Boat Jam: Escape the Bay requests non-personalized ads. Google and its partners may process IP addresses, approximate location, device identifiers, ad impressions, interactions, performance information, crash logs and other diagnostics to deliver and measure ads, manage choices, improve services and prevent invalid traffic. We do not request precise location.</p>",
  )}
  ${t(
    "<h3>Dina val</h3><p>När samtycke efterfrågas kan du godkänna, neka eller ändra dina val. Öppna menyn och välj Annonsintegritet när alternativet visas. Du kan fortsätta spela om du nekar. Det är frivilligt att se en annons för en extra ångring. Du kan alltid börja om gratis. Köpet Reklamfritt tar bort annonserna.</p>",
    "<h3>Your choices</h3><p>Where consent is requested, you can accept, decline or change your choices. Select Annonsintegritet in the game menu when available. You can continue playing after declining. Watching an ad for an extra undo is optional. Restarting a level is free. The Ad-free purchase removes ads.</p>",
  )}
  ${t(
    "<h3>Köp</h3><p>Apple hanterar betalningen och köphistoriken. För att leverera det du köpt kontrollerar spelet dina aktiva köp via StoreKit. Dataeden får inte dina kortuppgifter. Du kan återställa dina köp med samma Apple-konto via Återställ köp i butiken.</p>",
    "<h3>Purchases</h3><p>Apple handles payments and purchase history. The game checks your entitlements through StoreKit to deliver your purchases. Dataeden does not receive card details. Select Återställ köp in the shop to restore purchases with the same Apple Account.</p>",
  )}
  ${t(
    "<h3>Support och webbplats</h3><p>Om du mejlar oss använder vi din adress och innehållet i ditt mejl för att hjälpa dig. Vi sparar uppgifterna så länge ärendet kräver eller så länge vi måste enligt lag. Webbhotellet kan behandla tekniska uppgifter, bland annat IP-adress, för att visa och skydda supportsidan. Sidan använder inga analysverktyg.</p>",
    "<h3>Support and hosting</h3><p>If you email us, we use your address and message to help you. We keep this information only as long as needed for your request or as required by law. Our host may process technical information including your IP address to deliver and protect this page. This page uses no analytics tools.</p>",
  )}
  ${t(
    "<h3>Rättslig grund och mottagare</h3><p>Vi behandlar uppgifter för att leverera dina köp enligt avtal, för vårt berättigade intresse av att ge support och skydda våra tjänster samt med ditt samtycke där det krävs. Vi lämnar uppgifter till de leverantörer som behövs för respektive tjänst. Apple och Google kan behandla uppgifter utanför EU och EES. Deras policyer beskriver hur länge de sparar uppgifter, var de behandlas och vilka skydd de använder.</p>",
    "<h3>Legal basis and recipients</h3><p>We process data to deliver purchases under our contract with you, for our legitimate interests in supporting players and protecting our services, and with your consent where required. We share information with providers needed for each service. Apple and Google may process data outside the EU and EEA. Their policies explain retention, processing locations and safeguards.</p>",
  )}
  ${t(
    "<h3>Dina rättigheter</h3><p>Du kan återkalla samtycke när som helst. Kontakta Dataeden AB för att begära tillgång, rättelse, radering, begränsning eller flytt av uppgifter eller för att invända mot behandling. Vilka rättigheter som gäller beror på behandlingen. Du kan klaga hos Integritetsskyddsmyndigheten (IMY).</p>",
    "<h3>Your rights</h3><p>You can withdraw consent at any time. Contact Dataeden AB to request access, correction, erasure, restriction or portability, or to object to processing. Applicable rights depend on the processing involved. You may complain to the Swedish Authority for Privacy Protection (IMY).</p>",
  )}
  <p><a href="https://policies.google.com/technologies/partner-sites?hl=${t("sv","en")}">Google AdMob</a> · <a href="https://policies.google.com/privacy?hl=${t("sv","en")}">Google</a> · <a href="https://www.apple.com/legal/privacy/">Apple</a> · <a href="https://www.imy.se/">IMY</a></p>
  <p>${t("Kontakta Dataeden AB", "Contact Dataeden AB")} · <a href="mailto:johannes@dataeden.se?subject=Boat%20Jam">johannes@dataeden.se</a></p></section>`;
}
