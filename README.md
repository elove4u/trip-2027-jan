# 동해·남해 바다 로드트립 (2027.1.25~28)

Mobile trip app served from docs/ via GitHub Pages.

## Map link rule

Every event, transit leg and hotel in `docs/trip-data.js` names its Naver map target explicitly in `link`
(`["r:<restaurantId>"]`, `["p:<placeId>"]`, or `null` with `noLinkReason`). Each target's `keys` must appear
in the item title, and its `q` (the Naver search text) must contain those keys. Run the check before every commit:

    node tools/check-links.js --table

A local `.git/hooks/pre-commit` hook runs the same check and blocks the commit on any mismatch.

## 2027년 1월 가족여행

`docs/`를 그대로 정적 호스팅하거나 저장소 루트에서 `python3 -m http.server 3000 --directory docs`로 실행합니다. 별도의 빌드나 API 키는 필요 없습니다. `#d3/routes`는 물건리방조어부림 상세 지도, `#d4/meals/breakfast`는 미조항 아침 식사로 연결됩니다.

- 일정 시각은 교통과 겨울 날씨를 감안한 계획입니다. 기상청 특보, 공식 시설 공지, 출발 당일 내비게이션 예상 시간을 다시 확인하세요.
- 표기한 가격과 영업시간은 네이버 플레이스 등록 정보 기준이며, 미래 영업과 좌석을 보장하지 않습니다. 식당별 메뉴 원본과 위치는 사진 확대 또는 메뉴판 링크에서 확인할 수 있습니다.
- 여행지 사진은 Wikimedia Commons 각 파일의 이용 조건을 따릅니다. 저작자와 원본 주소는 `trip-data.js`와 화면 하단에 있습니다. 매장 메뉴 사진 축소본은 개인 일정표용이며 권리는 원등록자에게 있습니다. 공개 배포 전 이용 허락을 확인하시기 바랍니다.
- 기본 지도 자료는 통계청 2018년 시도 경계(southkorea/southkorea-maps) 및 OpenFreeMap의 OpenStreetMap 자료(© OpenStreetMap contributors, ODbL 1.0)를 단순화했습니다. 물건리 상세 지형 및 도로 데이터는 ODbL로 제공됩니다. 온라인 배경은 CARTO입니다. 지도 선은 방문 순서만 나타냅니다.
- Leaflet 1.9.4(BSD 2-Clause), Pretendard 부분 글꼴과 Caveat(SIL OFL)는 `docs/vendor`에 라이선스와 함께 포함했습니다.
- 일정 변경 후에는 `node tools/check-links.js --table`을 실행하고, 정적 자산을 교체할 때는 `sw.js`의 캐시 버전을 올리세요.
