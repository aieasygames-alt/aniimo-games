// Retired duplicate entry points keep their closest complete answer.
export const consolidatedRoutes = {
  "/elements/electric/": "/elements/lightning/",
  "/download/pc/": "/download/",
  "/download/mobile/": "/platforms/mobile/",
  "/download/ios/": "/platforms/ios/",
  "/download/android/": "/platforms/android/",
  "/download/ps5/": "/platforms/ps5/",
  "/download/xbox/": "/platforms/xbox/",
  "/download/epic-games/": "/platforms/epic-games/",
  "/download/steam/": "/platforms/steam/",
  "/codes/how-to-redeem/": "/codes/",
  "/codes/active/": "/codes/",
  "/codes/expired/": "/codes/",
  "/codes/aniimo-codes-not-working/": "/codes/",
  "/rewards/junior-wayfarer/": "/rewards/",
  "/rewards/susuta-egg/": "/rewards/",
  "/rewards/milestones/": "/rewards/",
  "/rewards/pre-registration/": "/rewards/",
  "/launch/aniimo-wishlist-guide/": "/download/"
};
export const canonicalContentPath = path => consolidatedRoutes[path] || path;
