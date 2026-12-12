import { officialLinks } from "./sources.js";

export const novemberReviewDate = "2026-11-28";
const patch = officialLinks.novemberTwentySixUpdate;
const earlier = officialLinks.novemberTwelveUpdate;
const reservation = "https://www.aniimo.com/en/version-reservation?activity_entry_source=official";
const guide = (slug, title, description, intro, source, points, faq, links = []) => ({
  slug, title, description, intro, source, points, faq, links,
  checked: novemberReviewDate, updated: novemberReviewDate, published: novemberReviewDate,
  status: "Confirmed", sourceType: "Official announcement reviewed; not independently tested in the game",
});

export const novemberGuideTopics = [
  guide("aniimo-affinity", "Aniimo Affinity: How to Raise It and Rename Aniimo",
    "Learn the official Aniimo Affinity gain methods, rename unlock, skill benefits and daily and weekly limits from the November 12 notice.",
    "Aniimo Affinity unlocks renaming and increases the effects of Heal and Swoleshroom on the affected Aniimo. The November 12 notice lists four ways to gain it, with daily and weekly limits for each Aniimo.", earlier, [
      ["Start with your Party or Home", "Place the Aniimo whose Affinity you want to raise in your Party or Home. The official notice says it gains Affinity gradually there; it does not publish a universal points-per-minute rate. Choose the individual Aniimo you intend to develop rather than assuming the gain is account-wide."],
      ["Use development and activities", "Star Up and Ascend grant Affinity. Completing Pathfinder Challenges, taking part in Operation: Egg Heist, and defeating wild Aniimo or Alphas with that Aniimo are also listed gain methods. These are alternatives to passive gain, not evidence that every action grants the same amount."],
      ["Check limits before spending", "Each Aniimo has daily and weekly Affinity gain limits. If progress stops, check both limit indicators in the current client before spending more materials or repeating an activity. Exact caps, reset times, thresholds and whether every source shares one cap are not provided in this notice."],
      ["Renaming and skill benefits", "Increase Affinity to unlock renaming and improve the effects of the named Heal and Swoleshroom active skills on that Aniimo. The announcement does not establish a damage multiplier, catch-rate increase, evolution unlock or general bonus to all skills."],
      ["A practical development order", "Editorial suggestion: put a partner you regularly use in your Party or Home, inspect its Affinity screen, and combine normal play with the listed activities. Keep Star Up and Ascend decisions tied to your broader development needs; the notice does not establish an optimal Affinity farming route."],
    ], [
      ["How do I rename an Aniimo?", "Raise that Aniimo's Affinity to unlock renaming, then check its current client interface. The official notice does not give the required level or button path."],
      ["Why has Affinity stopped increasing?", "Check that individual Aniimo's daily and weekly limits. No exact cap or universal reset hour is confirmed by the linked announcement."],
    ], [["Racing requirements", "/guides/aniimo-dash/"], ["Homeland guide", "/guides/aniimo-homeland-guide/"]]),
  guide("aniimo-dash", "Aniimo Dash Guide: Tracks, Entry and Weekly Rewards",
    "Check Aniimo Dash Level 40 entry, solo and group race hours, three tracks and the November 26 weekly quest and shop changes.",
    "Aniimo Dash requires Pathfinder Level 40. Full Throttle is solo racing available all day; Speed Showdown is group racing for up to eight Pathfinders, with a published daily 18:00–24:00 window. Check your server's mode screen for that daily clock.", earlier, [
      ["Prepare before the race", "Twine with an Aniimo on the designated track. The notice permits Party setup and buff preparation before a race; certain Aniimo can trigger track-specific special events. Redrock Trail's multiplayer mode does not currently offer those special events in the November 12 description. No sourced fastest-character ranking is established here."],
      ["Choose the right mode", "Breezy Plains Cup – Full Throttle is a solo time-and-rating challenge. Breezy Plains Cup – Speed Showdown is multiplayer, with up to eight racers and random item boxes. Its published opening hours are 18:00–24:00 daily; the sentence does not explicitly assign that daily window a time zone, so verify it against your server clock."],
      ["Three published tracks", "Greenfield Shallows opens after the November 12 update, Gullcove Cliffs from November 19 at 10:00 in each listed server zone, and Redrock Trail after the November 26 update. Their closing times are Europe December 9 23:59 UTC+0, Americas December 9 19:59 UTC−4, and APAC December 10 07:59 UTC+8. These are the published regional times, not one shared local date."],
      ["November 26 weekly additions", "The later notice adds four weekly quests: like Pathfinders 10 times in Group Races, use items 10 times in Group Races, complete one Solo Race, and earn A grade or higher once in Solo Race. Group Race best-placement records start after this update. Historical placements are not stated to be imported."],
      ["Rewards and performance", "Track missions award track-exclusive Designations, Profiles, avatar frames and development resources. November 26 adds Prismana Eggs to shop rewards; price, purchase limit and exact egg selection should be read in the current shop. That notice also lists console frame-drop and lightning-effect fixes. A patch entry is not a guarantee that every device runs smoothly."],
    ], [
      ["Can I race solo whenever I want?", "Full Throttle is described as available all day during its activity period. Group racing has a separate daily opening window."],
      ["Where are the new Prismana Eggs?", "The November 26 notice adds them to Aniimo Dash shop rewards. Check the shop for currency cost, stock and restrictions."],
    ], [["November 26 source", patch], ["Current calendar", "/events/"]]),
  guide("prismana-snapshots", "Prismana Snapshots: Five Types, Special Photos and Phase 3",
    "Understand Prismana Snapshots regular and special photo progress, Student II entry and the November 30 Phase 3 cutoff by server.",
    "Prismana Snapshots requires Student II and the in-game camera. Phase 3 runs November 23 at 04:00 to November 30 at 03:59 in each server's published time zone. Photographing the same Sparkling type again gives no extra progress.", earlier, [
      ["Check the phase target first", "Each phase designates a Prismana Form Aniimo. Read the current event target before searching and use the in-game camera to photograph its different Sparkling types. A normal screenshot is not the capture method specified by the notice. Target names and exact reward quantities are not supplied in the text used for this guide."],
      ["Regular Snapshot progress", "The first five different regular Sparkling types each grant their photo reward. Photograph all five different types for the additional completion reward. A sixth regular type does not add further progress or rewards. Five photos of one type are not equivalent to five different types."],
      ["Special Snapshot progress", "Your first Dazzling Sparkling photo and first Shadow Sparkling photo each have a type reward. Capturing either also unlocks the extra Special Snapshot reward once per phase. These special types do not count toward the five regular types. Keep the two progress tracks separate when checking a missing completion reward."],
      ["Convert the final deadline before travelling", "Phase 3 ends November 30 at 03:59 in each named server zone. In UTC, those cutoffs are November 29 at 19:59 for APAC, November 30 at 03:59 for Europe, and November 30 at 07:59 for Americas. In China time (UTC+8), they are November 30 at 03:59, 11:59 and 15:59 respectively. A phase can therefore be over on one server while still open on another. Use the event calendar for the status calculated from your selected server; the notice does not announce an extension."],
      ["Published phase schedule", "Phase 1 ended November 16 at 03:59; Phase 2 ran November 16 at 04:00 through November 23 at 03:59; Phase 3 runs November 23 at 04:00 through November 30 at 03:59. These clock times are separately listed for Europe UTC+0, Americas UTC−4 and APAC UTC+8."],
      ["When a photo does not count", "Confirm the phase, designated target, Prismana Form, Sparkling type and whether that type has already been credited. Then compare the regular and special counters. Keep a screenshot of the event target and progress if reporting a repeatable issue; the announcement does not support a guaranteed encounter route or an extension after the deadline."],
    ], [
      ["Does Shadow or Dazzling count toward the five regular types?", "No. They belong to Special Snapshots and do not count toward Regular Snapshot completion."],
      ["Can duplicate photos earn rewards?", "No. Repeated photos of the same Sparkling type grant no extra progress or duplicate rewards."],
    ], [["Sparkling and Renewal Pigment", "/guides/renewal-pigment/"], ["Event calendar", "/events/"]]),
  guide("whisperwake-isles-unlock", "Whisperwake Isles Unlock: Level 50, Titles and Quest Gates",
    "Check the November 26 Whisperwake Isles unlock requirements, reduced area levels, Safari progression and Elite Training guidance.",
    "The November 26 notice lowers Whisperwake Isles entry to Level 50 and Wayfarer III. Complete Breezy Plains: A New Journey as well; eligible players automatically receive the island main quest after the update.", patch, [
      ["Three checks before travelling", "Check character level, title and story completion independently: Level 50, Wayfarer III, and completion of A New Journey. The announcement names the requirement change under A Tale of Tide and Song, then calls the automatically received quest A Song from the Sea. Preserve that wording distinction when comparing your journal; do not assume the notice proves a localization bug."],
      ["Earlier Breezy Plains gate", "Rainbow of the Ground, the final Breezy Plains main-story chapter, now requires Level 45 and Wayfarer II. Reaching Level 50 alone does not establish that the required story or promotion has been completed. Read the journal and Title Promotion guidance before treating a locked quest as a server problem."],
      ["Reduced starting area levels", "The notice lists Tideblossom Coast at 52–57, Crescent Bay at 50–55, Rosy Mirelands at 56–58, Wildwater Gorge at 57–59 and Cloudreach Falls at 58–60. Tideblossom Coast is identified as Breezy Plains; the other four are Whisperwake Isles areas. These are published starting-area ranges, not exact spawn coordinates or universal creature levels."],
      ["Alphas, Omegas and Safaris", "Starting levels are reduced to Infergon Omega 48, Glameep Alpha 55, Luminelle Alpha 57, Sugartini Alpha 58, Jabster Alpha 59 and Jeburst Omega 60. Fewer Safaris are required for levels 41–54, with in-game mail compensation for affected players. The notice does not specify a universal compensation amount or instant level grant."],
      ["Elite Training and Title Promotion", "Players in Chapter of Breezy chapter six can continue the story and unlock Chapter of Whisperwake on reaching the isles. If you completed its first Elite Training chapter but cannot continue Title Promotion, follow the guidance back to Chapter of Breezy chapter six; reach Grade I Trailblazer before resuming Whisperwake promotion."],
    ], [
      ["Why am I Level 50 but still locked out?", "Check Wayfarer III and completion of A New Journey. Also inspect the quest journal after updating and restarting the client."],
      ["Is Whisperwake Isles the Egg Heist Lost Isles?", "This guide covers the exploration and story area. The Egg Heist setting and its mode rules are tracked separately."],
    ], [["Map hub", "/map/"], ["Return to Idyll", "/guides/return-to-idyll/"]]),
  guide("return-to-idyll", "Return to Idyll: Eligibility, Reunion Tokens and Rewards",
    "Check Return to Idyll's 14-day absence, 42-day cooldown, personal event deadline, 1,350-token egg reward and non-stacking party benefits.",
    "Return to Idyll activates when an eligible player logs in. All three requirements apply: Student I, at least 14 consecutive days offline, and at least 42 days since the last activation. It is not a single global event window for every account.", patch, [
      ["Check eligibility together", "Being offline for 14 days is not sufficient on its own: the character must also have reached Student I and satisfy the 42-day repeat-activation interval. Check the event screen after logging in. A friend's active event does not show that your account has met the same conditions."],
      ["Your personal closing time", "The event starts automatically on an eligible login and ends at 04:00 on the fifteenth day after activation. Record the activation date and the deadline displayed in your client. Do not count this as fourteen full 24-hour periods or substitute another server's calendar cutoff."],
      ["Login track and Return Journey", "The 7-Day Gift has different reward tiers for 14-day and 30-day absences. Return Journey tasks award Reunion Tokens and a Double-Cost Ticket lasting seven days. Token milestones award Glimmer; collecting 1,350 Reunion Tokens additionally grants one Prismana Egg of Choice. The notice does not establish the daily token yield or egg selection list."],
      ["Reunion Blessing", "When a returning Pathfinder teams up with others, the listed benefits are 20% more rewards from friends' Companion Mode Reports, 20% more rewards from friends' shared Prismatic Energy and a 10% increase in Companion Mode catching chance. These apply to the named systems, not every reward source or all open-world catches."],
      ["Stacking and a return checklist", "Multiple returning players do not stack the benefit; new-player and returning-player buffs are identical and do not stack either. Editorial suggestion: record your personal deadline, claim login gifts, check task progress, then coordinate Companion Mode with friends. Confirm the current egg choices before using the reward; no strongest choice is established by this announcement."],
    ], [
      ["Can two returners double the party bonus?", "No. The notice explicitly says the bonuses do not stack, including with the equivalent new-player benefit."],
      ["How many Reunion Tokens award the egg?", "The notice specifies 1,350 for one Prismana Egg of Choice. Check the client for the available selection."],
    ], [["Island entry changes", "/guides/whisperwake-isles-unlock/"], ["Rewards hub", "/rewards/"]]),
  guide("jaguaraun-fantasy-resonance", "Jaguaraun Fantasy Resonance: Tasks, Tokens and Offering Recipe",
    "Check Jaguaraun Fantasy Resonance entry, daily 04:00 appearance, Companion Mode progress and past Offering Recipes before December 17.",
    "Fantasy Resonance features Jaguaraun after the November 26 update. Reach Student I and complete Fantasy Investigation tasks; the published event ends December 17 at 03:59 in each server's time zone.", patch, [
      ["Appearance is not a permanent spawn claim", "The announcement says a group of Jaguaraun appears on the Continent of Idyll daily at 04:00 during this event. It does not provide coordinates, a guaranteed personal spawn, a drop probability or a permanent post-event habitat. Use the event and map indicators in your current client rather than an unsourced static route."],
      ["Work through Fantasy Investigation", "Complete the designated tasks to claim their rewards. Completing all Fantasy Investigation tasks grants the featured Aniimo's Offering Recipe. This wording does not mean that one encounter, one catch or merely logging in unlocks the full recipe reward."],
      ["Companion Mode helps catching tasks", "Jaguaraun caught by friends in Companion Mode also count toward the relevant catching-task progress. Check the named task before assuming that another player's catch satisfies every objective. The notice confirms progress sharing for those catching tasks, not a blanket shared reward claim."],
      ["Fantasy Tokens and missed rounds", "Complete the designated task in each investigation round to receive one Fantasy Token. One token can buy one past-round Aniimo Offering Recipe from the Event Vendor. The vendor's actual listings determine availability; the notice does not promise that every earlier recipe is always stocked or that unused tokens persist indefinitely."],
      ["End times and what remains unknown", "The end is December 17 03:59 Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively. This is the same wall-clock time in different server zones, not the same instant worldwide. Check your task progress and vendor before your own cutoff. Combat rankings, optimal builds and exact catching conditions are outside the sourced event text."],
    ], [
      ["Can I obtain an Offering Recipe I missed?", "The notice allows one past-round recipe per Fantasy Token at the Event Vendor, subject to its listings."],
      ["Does my friend's catch count?", "In Companion Mode it counts toward the relevant Jaguaraun catching tasks. Check the task wording for other requirements."],
    ], [["Event calendar", "/events/"], ["Database scope", "/aniimo/"]]),
  guide("annual-carnival-rewards", "Annual Carnival: Free Gift, Daily Claims and Starlight Echoes",
    "Find the free Annual Carnival gift, exact contents, Student I requirement and server deadlines; distinguish Starlight Echoes spending rewards.",
    "Annual Carnival runs November 27 at 14:00 through December 1 at 12:00 in each server's published zone. Student I players can claim a free Aniimo Gratitude Gift Box at Shop > Pack; Starlight Echoes is a separate spending-reward track.", patch, [
      ["Claim the free gift", "During the event, log in and open Shop > Pack for the free Aniimo Gratitude Gift Box. Its listed contents are one Departure with the Wind: Collectible Blind Box, 100 Wonder Sugar Crystals and five Vein Essence. Check that the selected pack is the free gift before confirming; the same section also contains special event bundles."],
      ["Check the event page daily", "The event page offers daily rewards such as appearance discount vouchers and random treasure chests. The announcement does not list every daily item or establish a catch-up claim rule for missed days. Read the current event screen instead of assuming a future login grants all previous daily rewards."],
      ["Understand Starlight Echoes", "Lumin Crystals spent during its event window count toward cumulative progress; reaching a specified tier allows the corresponding Starlight Reward claim on the Starlight Echoes page. This is spending-based eligibility. It is not a redeem code and does not establish that all listed prizes are free login rewards."],
      ["Separate bundle contents and pigment rules", "Special Annual Carnival bundles include Splendorweave items, Renewal Pigment, Prismatic Orb and other items. Renewal Pigment excludes Shadow Sparkling and Dazzling Sparkling from its guaranteed unowned result. The free gift's listed contents do not include Renewal Pigment; do not combine these two descriptions into a larger free-reward promise."],
      ["Use your server's deadline", "Europe: December 1 at 12:00 UTC+0. Americas: December 1 at 12:00 UTC−4. APAC: December 1 at 12:00 UTC+8. The starting clock is November 27 at 14:00 in those respective zones. Check eligibility, daily claims and already-earned milestone rewards before that server cutoff; no extension is confirmed here."],
    ], [
      ["Is the Carnival gift a code?", "No. It is claimed through Shop > Pack during the event by eligible Student I players."],
      ["Are Starlight Echoes rewards free login gifts?", "The official notice ties them to cumulative Lumin Crystal spending. They are separate from the free gift box."],
    ], [["Renewal Pigment limits", "/guides/renewal-pigment/"], ["Event calendar", "/events/"]]),
  guide("renewal-pigment", "Renewal Pigment: Guaranteed New Color and Exclusions",
    "Read the official Renewal Pigment guarantee, Shadow and Dazzling exclusions and what remains unconfirmed about acquisition and rerolls.",
    "The November 26 notice says Renewal Pigment guarantees a Sparkling Pigment you do not already own, excluding Shadow Sparkling and Dazzling Sparkling varieties. It does not promise either rare variety or a retrospective refund for earlier rerolls.", patch, [
      ["What the guarantee actually covers", "The official wording is one unowned Sparkling Pigment, with two explicit exclusions: Shadow Sparkling and Dazzling Sparkling. Treat those exclusions as part of the guarantee. An item that avoids an owned result in its eligible pool is not evidence that all pigment systems have been reworked."],
      ["Check the current item description", "Before using it, read the eligible result pool, ownership indicator and any conditions shown in the item-use screen. The announcement does not define whether ownership is tracked per Aniimo, form, account or another scope. It also does not specify what happens if all eligible results are already owned, so this guide does not recommend testing that edge case with a scarce item."],
      ["How it appears in the update", "The Carnival description lists Renewal Pigment among special-bundle items. That does not establish its complete acquisition table, universal cash price, free earnable alternatives, exchange limits or permanent availability. Compare the current shop and event descriptions rather than inferring those details from a social-media price claim."],
      ["Why players are discussing it", "The reviewed November 26 Reddit discussion includes disagreement about the exclusions and whether an additional item addresses earlier duplicate rolls. These are player reactions. The linked patch does not announce a general past-roll refund or a guarantee of Shadow or Dazzling, and this guide does not turn that discussion into a confirmed compensation policy."],
      ["Do not confuse it with photo-event types", "Prismana Snapshots has separate regular and special photo tracks. Its first Shadow or Dazzling photo reward does not mean Renewal Pigment can produce those types. If your goal is completing an event photo target, first check its phase, target and accepted types; a purchase does not automatically satisfy those requirements."],
    ], [
      ["Can Renewal Pigment give Shadow or Dazzling?", "The official guarantee explicitly excludes Shadow Sparkling and Dazzling Sparkling varieties."],
      ["Will old duplicate pigment rolls be refunded?", "No retrospective pigment-roll refund is announced in the reviewed November 26 notice. Community requests are not confirmation."],
    ], [["Discussion sample", "https://www.reddit.com/r/Aniimo/comments/1y3j3s4/departure_with_the_wind_part_2_november_26_update/"], ["Photo-event rules", "/guides/prismana-snapshots/"]]),
  guide("gracewing-reset", "Gracewing Reset: Eligible Forms, Refunds and Deadline",
    "Check Gracewing's limited reset eligibility, four covered forms, refunded development materials and the December 10–11 regional deadline.",
    "The November 26 update offers a limited reset for Gracewing obtained before that balance update. It covers Basic, Sea of Flowers, Nighttime and Mountain Woods forms. The reset returns specified development materials while removing their corresponding progression.", patch, [
      ["Check the individual Gracewing", "Eligibility is tied to obtaining Gracewing before the balance update and to the four named forms. The announcement does not extend this reset to every Aniimo, future Gracewing catches or every similarly named variant. Check the reset option and current client eligibility before planning a refund."],
      ["EXP and Star Up", "All EXP Items used are refunded and the corresponding EXP is deducted. Star Up returns to its initial state and all spent materials are refunded. This is a reset of the development those materials provided; it is not a bonus copy of the items while retaining the same progression."],
      ["Awakening and Capafruit", "Capability Awakening returns to its initial state and its materials are refunded. Capafruit is returned, uses become available again and its effects are removed. The notice does not promise refunds for every other expenditure, equipment choice or activity involving Gracewing."],
      ["Regional deadline", "The published ends are Europe December 10 at 20:00 UTC+0, Americas December 10 at 16:00 UTC−4, and APAC December 11 at 04:00 UTC+8. These three entries describe the same instant: December 10 at 20:00 UTC. Use the correct local date when setting your own reminder."],
      ["Healing fix versus strength verdict", "The patch separately lists a fix to the healing radius of Help! Gracewing! Players discuss its combat impact, but the notice does not publish an old-versus-new radius value or establish a universal tier change. Decide whether to reset after checking your actual build and the refund preview; no automatic reset or mandatory rebuild is announced."],
    ], [
      ["Do I keep the refunded progression?", "No. Corresponding EXP, Star Up, Awakening and Capafruit effects are removed or reset as specified."],
      ["Is the old Whirlbite reset still open?", "The November 12 notice ended that separate window November 27 at 04:00 in each listed server zone. It is historical as of this review."],
    ], [["Known issues and fixes", "/troubleshooting/aniimo-known-issues/"], ["Current events", "/events/"]]),
  guide("aniimo-season-2", "Aniimo Season 2: December 10 Preview and Pre-registration",
    "Check the Season 2 date, 69 new Aniimo preview, Tempestra, four new areas, winter events and exact reservation and mailbox deadlines.",
    "Season 2: Echoes of the Singing Sea is announced for December 10, 2026. As of November 28, the official reservation page previews 69 new Aniimo, Tempestra, four new regions and winter events. These are upcoming-version details, not confirmation that the content is playable today.", reservation, [
      ["Reserve before December 10", "Sign in and pre-register on the official new-version page by December 10 at 14:00 UTC+8. Its rules say rewards go to the mailbox of your chosen character after the update. This is a new-version campaign, separate from the game's earlier global-launch registration and from typed redeem codes."],
      ["Delivery and mailbox expiry", "The rules give a distribution period of December 10, 2026 at 19:00 through January 21, 2027 at 14:00 UTC+8. Reward mail expires after seven days. Players without a character must create one and claim within the published January 21 deadline; delivery may take time. The distribution opening is not independent proof of a universal server unlock hour."],
      ["69 new Aniimo and Tempestra", "The New Aniimo panel previews 69 additions and names Frostwingel, Conchkid and Prismana Malevsera as limited event Aniimo. The New Season panel introduces Legendary Tempestra and the Conch Throne, plus new Egg Heist maps, collectibles and challenges. Individual skill values, encounter routes and event conditions still require their detailed notices or Wiki records."],
      ["Four areas and three story chapters", "The New Regions & Story panel names Sunset Shoals, Tidehaze Isle, Icewind Coast and Rimefrost Reach. It lists A Joyful Gathering Place, An Ethereal Ode and Flames on the Icy Summit as new main-story chapters. Coordinates, access gates and a final complete regional spawn list are not given by this preview."],
      ["Winter and Homeland previews", "Starfrost Festival and Starfrost Wishes preview a Starfrost – Shining Conchkid Egg, Sparkling Cube, festive avatars and profiles. Starfrost Carols previews seasonal Frostpine and Gingerkin crops, Park cooperation to decorate the Starfrost Tree, gifts, furniture and vehicles. Separate activity dates and reward quantities are not confirmed by these short panels."],
      ["Read preview tense carefully", "Some promotional panels say now open or has begun, while the page heading, campaign rules and November 27 dated announcement schedule the season for December 10. This guide treats the panels as previews until a release notice or current client establishes availability. The site's database now has 120 source-matched names and five unresolved legacy names. These cover the official index observed November 30; the preview's 69 additions are not silently counted as verified records."],
    ], [
      ["Is Season 2 live on November 28?", "The dated official announcement schedules December 10. Promotional present tense on the reservation page is not sufficient to confirm earlier availability."],
      ["When does reservation close?", "December 10, 2026 at 14:00 UTC+8. Distribution begins at 19:00 UTC+8 that day, and delivered mail expires after seven days."],
      ["Does the Malevsera preview resolve its old database entry?", "It confirms that Prismana Malevsera is named in the preview, but does not verify the old entry's form data, image, skills or habitat. Those remain separate checks."],
    ], [["Dated season announcement", officialLinks.seasonTwoAnnouncement], ["Official November 28 X notice", "https://x.com/Aniimo_EN/status/2126360578318872915"], ["Current event deadlines", "/events/"]]),
  guide("aniimo-codev-contest", "Aniimo Co-Dev Contest: Entry Checklist, Deadline and FAQ",
    "Read the November 26 Co-Dev Contest schedule, original-art rules, template, two process images, submission steps and important licensing terms.",
    "The second An Aniimo Is Born Co-Dev Contest runs November 26, 2026 through February 14, 2027 at 23:59 UTC+8. Entry requires an original design, a public post using the supplied template and hashtags, and registration through the official linked form.", "https://www.aniimo.com/newslist/detail/100323", [
      ["Prepare a complete original design", "Use the official template for a full-body Aniimo, name and concept introduction. The rules list Fire, Water, Ice, Grass, Wind, Earth, Lightning or Dark as the design type choices. Submit a clear PNG or JPG no larger than 10 MB, keep layered originals and retain your creative materials throughout the contest."],
      ["Keep at least two process records", "Include at least two pieces from different stages, such as sketches, line art, color drafts, layer screenshots or traditional-drawing photos. The rules say process records are for judging and verification and are not made public. The FAQ permits traditional art and extra artwork alongside the required template; it rejects AI-generated work and third-party IP elements."],
      ["Complete all entry steps", "Publish your finished template design on Facebook, X or Instagram with #Aniimo and #AnAniimoIsBorn. Then use the Google Form linked from the official rules to submit the matching design, post URL and requested contact and account details. The public post alone is not a valid completed entry. This independent site does not collect entries or submit on your behalf."],
      ["Changes, multiple entries and eligibility", "The FAQ says an entry cannot be edited after submission, but another entry may be submitted. Multiple designs are allowed, with at most one award per participant across the listed categories. Country and region eligibility must be checked in the contest rules and General Campaign Terms; the FAQ does not promise worldwide eligibility."],
      ["Prizes and announcement", "The rules list up to 16 prizes: one Bond of Twining winner with a chance of in-game implementation, a $999 USD Amazon gift card and merchandise; five Shining Star winners with $400 cards and merchandise; and ten Mark of Resonance winners with $150 cards and merchandise. Winner announcement is scheduled for March 8, 2027 UTC+8. Selection depends on judging; submission does not guarantee a prize or implementation."],
      ["Review licensing before submitting", "The published rules grant Pawprint a non-exclusive, worldwide, royalty-free, perpetual, transferable license to the submitted design, including modification and in-game or social display. The Bond of Twining winner must also return the requested consent form within 14 calendar days or forfeit that position. Read the full current terms before entering; this checklist does not replace them."],
    ], [
      ["Can I use an AI-generated design?", "No. The official contest FAQ says AI-generated content is not accepted and submissions must be entirely original."],
      ["Is posting with the hashtags enough?", "No. Use the template, publish on an accepted platform and register through the official linked form with all required materials."],
    ], [["Official contest FAQ", "https://www.aniimo.com/newslist/detail/100322"], ["Official news", "/updates/"]]),
];

export const currentGuideLinks = novemberGuideTopics.map((topic) => [topic.title, `/guides/${topic.slug}/`, topic.description]);

// Dated additions for established pages. Original sections retain their own historical scope.
export const novemberTopicAdditions = {
  "aniimo-homeland-guide": [
    ["November 26: RV Level 16", "The largest RV model now unlocks at RV Level 16, and RV skins can be changed at that level. This is the RV's level, not an assertion that character Level 16 unlocks the largest vehicle."],
    ["Rain, furniture and limited stock", "Rain now waters crops automatically. Furniture placed over flooring snaps to floor height. Resource Exchange in the Home Shop has limited stock November 27 04:00 to December 2 03:59 in Europe UTC+0, Americas UTC−4 and APAC UTC+8. Check item lists and exchange limits in the shop."],
    ["November 12 improvements", "Furniture-set collection rewards were added to the Index, alongside HUD buttons for returning from another player's Park or Home to your own. These are announced interface changes; they do not confirm unlisted Park Buff recipes or remote Home-storage access."],
    ["Season 2 preview", "Starfrost Carols previews Frostpine and Gingerkin crops and a cooperative Starfrost Tree. These belong to the announced December 10 season, with detailed event dates still to be confirmed; they are not listed as current November crops here."],
  ],
  "egg-heist-rules": [
    ["November 26 Team Mode collectible bonus", "From the update to December 9 23:59 in each server zone, common and prized collectible drop rates from treasure chests or defeating Umbral Aniimo increase by 100% at every Team Mode difficulty. That wording is a relative increase, not a 100% guaranteed drop, doubled egg odds or a claim about every PvP reward."],
    ["November updates and reporting", "November 26 adds Prismatic Iris · Dark to Team Mode Chaos and improves full-inventory pickup and swapping. November 12 adds an in-match report button at top right and adjusts Umbral level caps across Team Mode difficulties. Use the current mode screen for rules beyond these announced changes."],
  ],
  "egg-heist-rewards": [
    ["Limited double collectible rates", "The November 26 notice raises common and prized collectible drop rates by 100% for Team Mode treasure chests and Umbral Aniimo at all difficulties, until December 9 23:59 Europe UTC+0, Americas UTC−4 or APAC UTC+8. It does not publish a base probability or double Prismana Egg odds."],
    ["New Chaos collectible", "Prismatic Iris · Dark is added to Team Mode Chaos. This is distinct from the timed rate increase; the notice does not give it an independent expiry or exact drop rate."],
  ],
  "aniimo-egg-heist-guide": [
    ["November 26 reward update", "Team Mode common and prized collectible drop rates increase by 100% from chests and Umbral Aniimo, at every difficulty, until December 9 23:59 in each server's listed zone. This is not a guaranteed drop or a blanket egg-rate bonus. Prismatic Iris · Dark is also added to Chaos Mode."],
  ],
  "aniimo-pre-register-guide": [
    ["Current Season 2 reservation", "A separate new-version campaign runs November 27 to December 10 at 14:00 UTC+8 on the official reservation page. Distribution runs December 10 at 19:00 to January 21, 2027 at 14:00 UTC+8. Delivered mail expires after seven days. Earlier launch-campaign rewards are not automatically included."],
  ],
  "aniimo-shiny": [
    ["Renewal Pigment boundary", "The November 26 notice guarantees an unowned Sparkling Pigment while excluding Shadow and Dazzling varieties. This does not confirm a change to wild encounter odds. Prismana Snapshots also treats those special types separately from the five regular photo types."],
  ],
};

export function applyNovemberReview(topic) {
  const additions = novemberTopicAdditions[topic.slug];
  if (!additions) return;
  topic.points = [...additions, ...(topic.points || [])];
  topic.checked = novemberReviewDate;
  topic.updated = novemberReviewDate;
  topic.source = topic.slug === "aniimo-pre-register-guide" ? reservation : patch;
  topic.sourceType = "Official November notices, with earlier source-dated context";
  topic.links = [...(topic.links || []), ["November 26 patch", patch], ["November 12 patch", earlier], ["November catch-up guides", "/guides/"]];
  if (topic.slug === "aniimo-pre-register-guide") {
    topic.title = "Aniimo Pre-registration: Season 2 and Earlier Launch Rewards";
    topic.description = "Find the current Season 2 reservation deadline and mailbox rules, separately from historical Susuta and global-launch rewards.";
    topic.intro = "The active new-version reservation is for Season 2, announced for December 10. Earlier mobile and global-launch registration campaigns follow their own eligibility and delivery rules.";
    topic.points = [...additions, ["Keep earlier rewards separate", "The earlier launch campaign included milestone items and Susuta reward tracking. A new Season 2 reservation does not automatically qualify an account for those historical rewards."], ["Use the official campaign page", "Open the official version-reservation page, choose the intended character and check the rules before submitting. Store install buttons and typed redeem codes are separate systems."]];
    topic.faq = [["Where do I reserve Season 2?", "Use the official version-reservation page linked here before December 10, 2026 at 14:00 UTC+8."], ["Does Season 2 reservation include old Susuta rewards?", "The current rules do not establish that. Treat earlier launch rewards as a separate campaign."], ["How long does delivered mail last?", "Seven days. Claim promptly; the distribution period ends January 21, 2027 at 14:00 UTC+8."]];
    topic.links.unshift(["Full Season 2 guide", "/guides/aniimo-season-2/"], ["Official reservation rules", reservation]);
  }
}

// Deadline conversion added after re-reading the regional schedule on November 30.
const snapshots = novemberGuideTopics.find(topic => topic.slug === "prismana-snapshots");
snapshots.updated = "2026-11-30";
snapshots.checked = "2026-11-30";

// Focused deadline/action review: official notices re-read December 5, 2026.
const resetReview = novemberGuideTopics.find(topic => topic.slug === 'gracewing-reset');
Object.assign(resetReview, {
  title: 'Gracewing Reset: Refund Checklist & December 10–11 Deadline',
  description: 'Check Gracewing reset eligibility, what progression you lose, and the shared December 10 20:00 UTC deadline before choosing whether to rebuild.',
  intro: 'Gracewing obtained before the November 26 balance update may qualify for the limited reset in four named forms. All three regional deadlines represent December 10, 2026 at 20:00 UTC, which is December 11 at 04:00 in APAC. A refund removes the corresponding development; check the individual preview before confirming.',
  updated: '2026-12-05', checked: '2026-12-05',
  decision: {
    title: 'What a Gracewing reset gives back — and removes',
    headers: ['Development', 'Refund', 'Effect on this Gracewing'],
    rows: [
      ['EXP', 'All EXP Items used', 'Corresponding EXP deducted'],
      ['Star Up', 'All materials used', 'Returns to its initial state'],
      ['Capability Awakening', 'All materials used', 'Returns to its initial state'],
      ['Capafruit', 'Fruit returned; uses become available again', 'Fruit effects removed'],
    ],
    note: 'The November 26 notice names Basic, Sea of Flowers, Nighttime and Mountain Woods forms obtained before that balance update. It does not announce an automatic refund or a refund for every other expense.',
  },
});
resetReview.points.push(
  ['Decide before confirming', 'If you still use this individual as your healer, compare the materials you would recover with the development you would remove and the cost of building your alternative. If you have not decided to rebuild, the deadline alone is not a reason to reset. This is a decision checklist, not a claim that Gracewing became weaker.'],
  ['If the reset option is missing', 'Check when this individual was obtained and the form shown in the current client against the four announcement names. Record the server, individual and displayed eligibility message before contacting official support. This guide cannot establish an undocumented menu path, undo option or exception for a later catch.'],
);
resetReview.faq.push(
  ['Is December 11 an extra day for APAC?', 'No. APAC December 11 04:00 UTC+8 equals Europe December 10 20:00 UTC+0 and Americas December 10 16:00 UTC−4. All three reset deadlines are the same instant.'],
  ['Does the Season 2 update automatically reset Gracewing?', 'The notice offers a limited reset; it does not announce an automatic reset. Confirm eligibility and the refund preview in the client rather than assuming a season change will refund materials.'],
);
resetReview.links.unshift(['Gracewing skills and support choices', '/aniimo/gracewing/']);

const dashReview = novemberGuideTopics.find(topic => topic.slug === 'aniimo-dash');
Object.assign(dashReview, {
  title: 'Aniimo Dash: Solo & Group Quests, Rewards and Closing Times',
  description: 'Plan Aniimo Dash solo and group quests, check Level 40 entry and Prismana Egg shop rewards, and resolve the older track clock versus Season 1 end.',
  intro: 'Aniimo Dash requires Pathfinder Level 40. Use Full Throttle for solo completion and A-grade tasks; use Speed Showdown for likes and item-use tasks in Group Races. Before the season closes, inspect quest progress and shop rewards in the client. The older track clock and newer Season 1 end time differ, so do not rely on a final extra racing window.',
  updated: '2026-12-05', checked: '2026-12-05',
  decision: {
    title: 'Choose the race that advances your weekly task',
    headers: ['November 26 weekly quest', 'Required mode', 'Check before leaving'],
    rows: [
      ['Like other Pathfinders 10 times', 'Group Races', 'Like-task progress, not race completion alone'],
      ['Use items 10 times', 'Group Races', 'Item-use progress, not just collecting boxes'],
      ['Complete one Solo Race', 'Full Throttle', 'Completion recorded on the quest page'],
      ['Earn A grade or higher once', 'Full Throttle', 'A qualifying grade, not simply finishing'],
    ],
    note: 'These are the four added weekly quests from November 26. Their reward quantities and any automatic claiming behavior are not specified in that notice.',
  },
});
dashReview.points.push(
  ['Plan around the earlier season end', 'The November 12 track notice ends racing at Europe December 9 23:59 UTC+0 / Americas December 9 19:59 UTC−4 / APAC December 10 07:59 UTC+8. The December 3 wrap-up ends Season 1 at 23:00 / 19:00 / 07:00 respectively, 59 minutes earlier. It does not separately reconcile Dash. Finish races and inspect rewards before the earlier season-end time where possible; check the mode screen for actual access. This is planning advice, not a newly announced Dash shutdown.'],
  ['Check rewards before logging out', 'Inspect completed weekly and track missions, then the Dash shop for any Prismana Egg you can actually redeem with your available currency. The reviewed notices do not specify unused Dash currency conversion, automatic quest-reward mail, or a Season 2 shop carryover. Do not assume that the mail guarantees for other modes apply here.'],
);
dashReview.faq.push(['Can I keep racing for 59 minutes after Season 1 ends?', 'The older track notice and newer season-end notice leave that interval unresolved. No extra access is promised here. Complete your planned races before the earlier season-end time and check the live mode screen.']);
dashReview.links.push(['Season 1 wrap-up and reward rules', 'https://www.aniimo.com/newslist/detail/100359'], ['Season 2 transition guide', '/guides/aniimo-season-2/']);
