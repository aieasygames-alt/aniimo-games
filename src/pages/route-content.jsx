import React from "react";
import { BookOpen, Download, Search } from "lucide-react";
import {
  AniimoDetail,
  AboutPage,
  BeginnerPage,
  BeginnerTopicPage,
  BestAniimoPage,
  ChoiceTopicPage,
  CodeRewardTopicPage,
  CodesPage,
  CollectionPage,
  CompareHubPage,
  ContactPage,
  DatabasePage,
  DownloadPage,
  DownloadTopicPage,
  EditorialPolicyPage,
  EvolutionPage,
  EventsPage,
  WeeklyPlanPage,
  FreshnessPage,
  GuideSummary,
  GlossaryPage,
  GuideHubPage,
  HomePage,
  LaunchDayPage,
  LaunchHubPage,
  LaunchTrackerPage,
  MediaPage,
  LocationTopicPage,
  MapPage,
  MechanicsHubPage,
  NewsTopicPage,
  NotFoundPage,
  PlatformPage,
  PreRegistrationRewardsPage,
  PrivacyPolicyPage,
  TermsPage,
  RegionDetail,
  ReleaseDatePage,
  RewardsPage,
  SiteIndexPage,
  SourcesPage,
  StatusGuide,
  SourceArchivePage,
  TopicGuidePage,
  TroubleshootingPage,
  UpdatesPage,
  AniimoComparePage,
  TeamBuilderPage,
  CollectionTrackerPage,
} from "./pages.jsx";

export function RouteContent({ routeInfo, path, detail, regionDetail, sharedProps, navigate }) {
 return <>
        {routeInfo.type === "localized-aniimo" ? (
          <AniimoDetail item={routeInfo.detail} navigate={navigate} localized />
        ) : detail ? (
          <AniimoDetail item={detail} navigate={navigate} />
        ) : regionDetail ? (
          <RegionDetail region={regionDetail} navigate={navigate} />
        ) : routeInfo.type === "element" ? (
          <CollectionPage type="element" value={routeInfo.element} navigate={navigate} />
        ) : routeInfo.type === "role" ? (
          <CollectionPage type="role" value={routeInfo.role} navigate={navigate} />
        ) : routeInfo.type === "stage" ? (
          <CollectionPage type="stage" value={routeInfo.stage} navigate={navigate} />
        ) : routeInfo.type === "status" ? (
          <CollectionPage type="status" value={routeInfo.status} navigate={navigate} />
        ) : routeInfo.type === "beginner-topic" ? (
          <BeginnerTopicPage topic={routeInfo.beginnerTopic} navigate={navigate} />
        ) : routeInfo.type === "download-topic" ? (
          <DownloadTopicPage topic={routeInfo.downloadTopic} />
        ) : routeInfo.type === "code-reward-topic" ? (
          <CodeRewardTopicPage topic={routeInfo.codeRewardTopic} />
        ) : routeInfo.type === "news-topic" ? (
          <NewsTopicPage topic={routeInfo.newsTopic} />
        ) : routeInfo.type === "location-topic" ? (
          <LocationTopicPage region={routeInfo.locationRegion} navigate={navigate} />
        ) : routeInfo.type === "choice-topic" ? (
          <ChoiceTopicPage topic={routeInfo.choiceTopic} navigate={navigate} />
        ) : routeInfo.type === "official-pitch-topic" ? (
          <TopicGuidePage topic={routeInfo.officialPitchTopic} kicker="Official Guide" icon={<BookOpen />} navigate={navigate} />
        ) : routeInfo.type === "social-intent-topic" ? (
          <TopicGuidePage topic={routeInfo.socialIntentTopic} kicker="Comparison" icon={<Search />} navigate={navigate} />
        ) : routeInfo.type === "search-suggestion-topic" ? (
          <TopicGuidePage topic={routeInfo.searchSuggestionTopic} kicker="Search Topic" icon={<Search />} navigate={navigate} />
        ) : routeInfo.type === "glossary-topic" ? (
          <TopicGuidePage topic={routeInfo.glossaryTopic} kicker="Glossary" icon={<BookOpen />} navigate={navigate} />
        ) : routeInfo.type === "troubleshooting-topic" ? (
          <TopicGuidePage topic={routeInfo.troubleshootingTopic} kicker="Troubleshooting" icon={<Download />} navigate={navigate} />
        ) : routeInfo.type === "mechanic-deep-dive-topic" ? (
          <TopicGuidePage topic={routeInfo.mechanicDeepDiveTopic} kicker="Mechanics" icon={<BookOpen />} navigate={navigate} />
        ) : routeInfo.type === "media-detail-topic" ? (
          <TopicGuidePage topic={routeInfo.mediaDetailTopic} kicker="Media" icon={<Search />} navigate={navigate} />
        ) : routeInfo.type === "conversion-topic" ? (
          <TopicGuidePage topic={routeInfo.conversionTopic} kicker="Launch" icon={<Download />} navigate={navigate} />
        ) : routeInfo.type === "refresh-planning-topic" ? (
          <TopicGuidePage topic={routeInfo.refreshPlanningTopic} kicker="Growth" icon={<Search />} navigate={navigate} />
        ) : routeInfo.type === "freshness-page" ? (
          <FreshnessPage topic={routeInfo.freshnessPage} navigate={navigate} />
        ) : routeInfo.type === "localized-topic" ? (
          <TopicGuidePage topic={routeInfo.localizedTopic} kicker={routeInfo.localizedTopic.locale.toUpperCase()} icon={<Search />} navigate={navigate} />
        ) : routeInfo.type === "aniimo-compare" ? (
          <AniimoComparePage navigate={navigate} />
        ) : routeInfo.type === "team-builder" ? (
          <TeamBuilderPage navigate={navigate} />
        ) : routeInfo.type === "collection-tracker" ? (
          <CollectionTrackerPage navigate={navigate} />
        ) : routeInfo.type === "weekly-plan" ? (
          <WeeklyPlanPage navigate={navigate} />
        ) : routeInfo.path === "/aniimo/" ? (
          <DatabasePage {...sharedProps} />
        ) : routeInfo.path === "/map/" ? (
          <MapPage navigate={navigate} />
        ) : routeInfo.path === "/evolution/" ? (
          <EvolutionPage navigate={navigate} />
        ) : routeInfo.path === "/codes/" ? (
          <CodesPage navigate={navigate} />
        ) : routeInfo.path === "/rewards/" ? (
          <RewardsPage navigate={navigate} />
        ) : routeInfo.path === "/download/" ? (
          <DownloadPage navigate={navigate} />
        ) : routeInfo.path === "/release-date/" ? (
          <ReleaseDatePage />
        ) : routeInfo.path === "/beginner-guide/" ? (
          <BeginnerPage navigate={navigate} />
        ) : routeInfo.path === "/updates/" ? (
          <UpdatesPage />
        ) : routeInfo.path === "/events/" ? (
          <EventsPage navigate={navigate} />
        ) : routeInfo.path === "/launch-day/" ? (
          <LaunchDayPage navigate={navigate} />
        ) : routeInfo.path === "/launch-tracker/" ? (
          <LaunchTrackerPage navigate={navigate} />
        ) : routeInfo.path === "/sources/" ? (
          <SourcesPage />
        ) : routeInfo.path === "/site-index/" ? (
          <SiteIndexPage navigate={navigate} />
        ) : routeInfo.path === "/guides/" ? (
          <GuideHubPage navigate={navigate} />
        ) : routeInfo.path === "/compare/" ? (
          <CompareHubPage navigate={navigate} />
        ) : routeInfo.path === "/mechanics/" ? (
          <MechanicsHubPage navigate={navigate} />
        ) : routeInfo.path === "/launch/" ? (
          <LaunchHubPage navigate={navigate} />
        ) : routeInfo.path === "/glossary/" ? (
          <GlossaryPage navigate={navigate} />
        ) : routeInfo.path === "/media/" ? (
          <MediaPage navigate={navigate} />
        ) : routeInfo.path === "/troubleshooting/" ? (
          <TroubleshootingPage navigate={navigate} />
        ) : routeInfo.path === "/source-archive/" ? (
          <SourceArchivePage />
        ) : routeInfo.path === "/best-aniimo/" ? (
          <BestAniimoPage navigate={navigate} />
        ) : routeInfo.path === "/platforms/steam/" ? (
          <PlatformPage type="steam" />
        ) : routeInfo.path === "/platforms/mobile/" ? (
          <PlatformPage type="mobile" />
        ) : routeInfo.path === "/platforms/ps5/" ? (
          <PlatformPage type="ps5" />
        ) : routeInfo.path === "/platforms/xbox/" ? (
          <PlatformPage type="xbox" />
        ) : routeInfo.path === "/platforms/epic-games/" ? (
          <PlatformPage type="epic-games" />
        ) : routeInfo.path === "/platforms/ios/" ? (
          <PlatformPage type="ios" />
        ) : routeInfo.path === "/platforms/android/" ? (
          <PlatformPage type="android" />
        ) : routeInfo.path === "/about/" ? (
          <AboutPage />
        ) : routeInfo.path === "/editorial-policy/" ? (
          <EditorialPolicyPage />
        ) : routeInfo.path === "/contact/" ? (
          <ContactPage />
        ) : routeInfo.path === "/privacy-policy/" ? (
          <PrivacyPolicyPage />
        ) : routeInfo.path === "/terms/" ? (
          <TermsPage />
        ) : routeInfo.path === "/" && path === "/" ? (
          <>
            <HomePage {...sharedProps} />
            <GuideSummary />
            <StatusGuide />
          </>
        ) : (
          <NotFoundPage navigate={navigate} />
        )}
 </>;
}
