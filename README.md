# 동해·남해 바다 로드트립 (2027.1.25~28)

Mobile trip app served from docs/ via GitHub Pages.

## Map link rule

Every event, transit leg and hotel in `docs/trip-data.js` names its Naver map target explicitly in `link`
(`["r:<restaurantId>"]`, `["p:<placeId>"]`, or `null` with `noLinkReason`). Each target's `keys` must appear
in the item title, and its `q` (the Naver search text) must contain those keys. Run the check before every commit:

    node tools/check-links.js --table

A local `.git/hooks/pre-commit` hook runs the same check and blocks the commit on any mismatch.
