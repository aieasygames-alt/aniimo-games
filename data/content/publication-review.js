import { officialLinks } from './sources.js';

const support = officialLinks.pcConsoleSupport;
const reviewed = {
  'aniimo-region-availability': {
    title: 'Aniimo Region Availability: Store Country and Server',
    description: 'Diagnose a missing Aniimo store listing or character by separating store country, account linking and game server.',
    intro: 'Store availability and character location are separate checks. A missing download button concerns your store account or device; a missing character can concern your Aniimo account and server. Changing one does not automatically fix the other.',
    points: [
      ['Missing store listing', 'Open the official store on the device and account you intend to use. Record store country, device, operating-system version and the exact message. This guide does not claim that every country is supported. Avoid unofficial installers and account purchases.'],
      ['Existing character not visible', 'Confirm the Aniimo Pass and server used previously. The official PC/console FAQ says different servers have independent progress, while the same account on the same server shares progress across platforms. Reinstalling does not merge servers.'],
      ['PlayStation region', 'The September 14 FAQ says PSN region automatically assigns the server. Before linking an existing Aniimo Pass, check that this server matches the one containing your character. Do not assume changing store language changes the server.'],
      ['Console first login', 'The documented console link to an existing Aniimo Pass is available only at the first-login popup. Skipping creates a new Pass that cannot later be linked to the existing one under that rule. The later Email Link option described for Steam beta accounts is a separate case.'],
      ['Escalate with useful evidence', 'For an account or region problem, send the exact error, platform, store country, server and time to support_en@aniimo.com. Do not send passwords, recovery codes or payment-card details.'],
    ],
    faq: [['Does Aniimo share progress between servers?', 'No. The official FAQ describes independent progress on different servers. Cross-platform sharing requires the same account and server.'], ['Does a missing store page prove that my account is broken?', 'No. Store country, device compatibility, account linking and game server are distinct checks. Record the exact store message before changing accounts.']],
  },
  'aniimo-platforms': {
    title: 'Aniimo Platforms: Which Store and Account Should You Use?',
    description: 'Choose the official Aniimo PC, console or mobile store and check account linking before moving an existing character.',
    intro: 'Aniimo has official PC, PlayStation 5, Xbox, iOS and Android paths. Choose your device, then check the account and server containing your character before the first login on another platform.',
    points: [
      ['PC stores', 'Use Steam or Epic Games Store through the official download hub. Check the current store requirements and update client; a search result containing the game name is not sufficient to authenticate an installer.'],
      ['Consoles', 'Use the official PS5 or Xbox listing. The dated support FAQ covers PS5 and PS5 Pro, not PS4. It warns that linking an existing Aniimo Pass on console is a first-login decision. Read the prompt before creating another account.'],
      ['Mobile', 'Use App Store or Google Play on the intended device. Store visibility and compatibility depend on the account country and device. PC/console launched September 16, 2026; mobile launched September 23. These historical dates do not promise availability in every country.'],
      ['Progress sharing', 'The official FAQ requires the same account and server for cross-platform progress. Different servers are independent. PSN region determines server assignment, so check it against an existing character before linking.'],
      ['Unsupported assumptions', 'A PC listing does not establish Steam Deck verification, and an Xbox listing does not by itself establish a Game Pass entitlement. Switch and Switch 2 are not treated as confirmed here without an official listing.'],
    ],
    faq: [['Where should I download Aniimo?', 'Use the official download hub to reach Steam, Epic Games Store, PlayStation, Xbox, App Store or Google Play. Check the listing for your device and country.'], ['Will my character follow me to another platform?', 'The documented rule requires the same Aniimo account and server. Account linking and server assignment must be checked before starting a new save.']],
  },
  'aniimo-steam-deck': {
    title: 'Aniimo on Steam Deck: Compatibility Checks Before You Install',
    description: 'Separate Aniimo PC availability from Steam Deck verification, controller behavior and performance evidence.',
    intro: 'Aniimo being available on Steam does not establish Steam Deck verification or a stable performance target. We have not independently tested the current client on Steam Deck and do not publish a verified badge or FPS estimate here.',
    points: [
      ['Read the current compatibility notice', 'Check the official Steam listing on your device for its current Deck status and any launcher or input warnings. A player report should identify the game build, SteamOS version and configuration before it informs a decision.'],
      ['Check access before performance', 'Establish whether the official client installs, updates and reaches account login. Launcher or authentication failures are different from low frame rate. Use official repair tools rather than repackaged clients.'],
      ['Test the whole input path', 'If you test it yourself, check menus, text entry, combat, camera and any touch-dependent screen. Controller recognition at the title screen does not establish that every menu is usable on the Deck display.'],
      ['Preserve an existing character', 'Check Aniimo Pass and server before creating a new save. The official FAQ describes independent progress on different servers. It also distinguishes later linking for Steam beta accounts from the console first-login rule.'],
      ['Share reproducible findings', 'Record client build, SteamOS version, input layout, exact symptom and whether you used the official client. Performance findings need a named scene and settings; a short loading-screen clip cannot establish sustained playability.'],
    ],
    faq: [['Is Aniimo Steam Deck verified?', 'This guide has not established the current Steam Deck badge. Check the official Steam compatibility notice; PC availability alone is not verification.'], ['What FPS can I expect?', 'No measured Steam Deck benchmark is published here. A useful report needs the current build, system version, settings and a repeatable gameplay scene.']],
  },
};

export function applyPublicationReview(topic) {
  if (topic.locale || !reviewed[topic.slug]) return;
  Object.assign(topic, reviewed[topic.slug], {playerWorkflow: true, checked: '2026-11-30', updated: '2026-11-30', source: support, sourceType: 'Official PC/console FAQ (September 14, 2026); editorial troubleshooting interpretation', links: [
    ['Official support FAQ', support, 'Dated account and server rules; source read November 30.'],
    ['Official download paths', '/download/', 'Choose your device and store.'],
    ['Existing character and multiplayer help', '/compare/aniimo-crossplay/', 'Account, server and cross-platform boundaries.'],
  ]});
}
