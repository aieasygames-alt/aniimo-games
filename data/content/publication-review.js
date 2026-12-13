import { officialLinks } from './sources.js';

const support = officialLinks.pcConsoleSupport;
const reviewed = {
  'aniimo-platforms': {
    title: 'Aniimo Platforms: Which Store and Account Should You Use?',
    description: 'Choose the official Aniimo PC, console or mobile storefront and check same-server account linking rules before moving your character across platforms.',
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
};

export function applyPublicationReview(topic) {
  if (topic.locale || !reviewed[topic.slug]) return;
  Object.assign(topic, reviewed[topic.slug], {playerWorkflow: true, checked: '2026-11-30', updated: '2026-11-30', source: support, sourceType: 'Official PC/console FAQ (September 14, 2026); editorial troubleshooting interpretation', links: [
    ['Official support FAQ', support, 'Dated account and server rules; source read November 30.'],
    ['Official download paths', '/download/', 'Choose your device and store.'],
    ['Existing character and multiplayer help', '/compare/aniimo-crossplay/', 'Account, server and cross-platform boundaries.'],
  ]});
}
