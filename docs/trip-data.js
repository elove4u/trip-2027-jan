// Trip data for the January 2027 east-to-south coast road trip.
// Coordinates are approximate (marked by `approx: true`) unless verified.
// Every event, transit leg and hotel names its Naver map target explicitly in `link`:
//   ["r:<restaurantId>"] or ["p:<placeId>"] (several allowed), or null with `noLinkReason`.
// The target's `keys` must appear in the item title; run `node tools/check-links.js` before committing.
const trip = {
  id: "kr-coast-2027-01",
  title: "동해·남해 바다 로드트립",
  subtitle: "2027.1.25(월) ~ 1.28(목) · 성인 4명 · 자가용",
  route: "수원 → 정동진 → 부산 해운대 → 남해 → 목포",
  timeZone: "Asia/Seoul",
  version: "2027-01-v3",
  cities: {
    jeongdongjin: { name: "정동진", color: "#1f7a8c" },
    busan: { name: "부산", color: "#3a5ba0" },
    namhae: { name: "남해", color: "#2f8f5b" },
    mokpo: { name: "목포", color: "#b5653a" }
  },
  places: {
    suwon: { name: "수원 (출발지)", lat: 37.2636, lng: 127.0286, approx: true, keys: ["수원"] },
    seaRoad: { name: "정동심곡 바다부채길 (정동 매표소)", lat: 37.6858, lng: 129.0366, approx: true, q: "정동심곡바다부채길 정동매표소", keys: ["바다부채길"] },
    sunCruise: { name: "썬크루즈 리조트 (확인 필요)", lat: 37.6848, lng: 129.0413, approx: true, q: "정동진 썬크루즈 리조트", keys: ["썬크루즈"] },
    jdjStation: { name: "정동진역", lat: 37.6912, lng: 129.0343, approx: true, q: "정동진역", keys: ["정동진역"] },
    pohang: { name: "원조 환여횟집 (포항 영일대)", lat: 36.0650, lng: 129.3910, approx: true, q: "원조환여횟집 포항", keys: ["환여횟집"] },
    palatium: { name: "팔라티움 해운대 바이 소노펠리체", lat: 35.1628, lng: 129.1598, approx: true, q: "팔라티움 해운대 바이 소노펠리체", keys: ["팔라티움"] },
    mipo: { name: "블루라인파크 미포정거장", lat: 35.1585, lng: 129.1702, approx: true, q: "블루라인파크 미포정거장", keys: ["미포"] },
    cheongsapo: { name: "블루라인파크 청사포정거장", lat: 35.1606, lng: 129.1920, approx: true, q: "블루라인파크 청사포정거장", keys: ["청사포"] },
    dongbaek: { name: "해운대 동백섬", lat: 35.1550, lng: 129.1520, approx: true, q: "해운대 동백섬", keys: ["동백섬"] },
    germanVillage: { name: "남해 독일마을", lat: 34.7980, lng: 128.0410, approx: true, q: "남해 독일마을", keys: ["독일마을"] },
    gardenVillage: { name: "남해 원예예술촌", lat: 34.7990, lng: 128.0370, approx: true, q: "남해 원예예술촌", keys: ["원예예술촌"] },
    mulgeon: { name: "물건방조어부림", lat: 34.7940, lng: 128.0460, approx: true, q: "남해 물건방조어부림", keys: ["물건방조어부림"] },
    solBeach: { name: "쏠비치 남해 (미조면)", lat: 34.7150, lng: 128.0490, approx: true, q: "쏠비치 남해", keys: ["쏠비치"] },
    mijo: { name: "미조항", lat: 34.7165, lng: 128.0455, approx: true, q: "남해 미조항", keys: ["미조항"] },
    suncheonBay: { name: "순천만습지", lat: 34.8860, lng: 127.5090, approx: true, q: "순천만습지", keys: ["순천만"] },
    beolgyo: { name: "부용산꼬막식당 (벌교)", lat: 34.8440, lng: 127.3420, approx: true, q: "부용산꼬막식당 벌교", keys: ["부용산꼬막식당"] },
    boseongTea: { name: "보성 대한다원 녹차밭", lat: 34.7180, lng: 127.0850, approx: true, q: "보성 대한다원", keys: ["대한다원"] },
    yudalsan: { name: "목포 유달산 (장인어른 댁 인근)", lat: 34.7890, lng: 126.3740, approx: true, q: "목포 유달산", keys: ["유달산"] },
    sandglass: { name: "정동진 모래시계공원", lat: 37.6895, lng: 129.0345, approx: true, q: "정동진 모래시계공원", keys: ["모래시계공원"] },
    thebay: { name: "더베이101", lat: 35.1565, lng: 129.1525, approx: true, q: "해운대 더베이101", keys: ["더베이101"] },
    daraengi: { name: "남해 가천 다랭이마을", lat: 34.7275, lng: 127.8925, approx: true, q: "남해 가천다랭이마을", keys: ["다랭이마을"] }
  },
  // Restaurants: rating is NOT fabricated. kakao = "확인 필요" until the traveler checks the Kakao Map link.
  restaurants: {
    badamaeul: { keys: ["바다마을횟집"], name: "바다마을횟집", area: "정동진", food: "물회 · 활어회", icon: "🐟", price: "점심특선 1인 약 2만원 (2인 이상)", q: "정동진 바다마을횟집", tags: ["후기: 점심특선·픽업 서비스"], note: "광어·전복 물회. 바다부채길 출발 전 점심으로 동선이 좋습니다." },
    sanhoet: { keys: ["산횟집"], name: "산횟집", area: "정동진", food: "물회 · 회덮밥", icon: "🥗", price: "1인 2만원 안팎 (확인 필요)", q: "정동진 산횟집", tags: ["다이닝코드 물회 상위"], note: "물회·회덮밥 후기가 좋은 소박한 집. 바다마을횟집 대안." },
    haedonga: { keys: ["해돈가"], name: "해돈가", area: "정동진", food: "해산물 · 삼합", icon: "🦐", price: "1인 3만원 내외 (관광지 가격)", q: "정동진 해돈가", tags: ["다이닝코드 ★4.2"], note: "정동진 해산물 상위권. 4인이면 큰 메뉴 하나 + 식사로 예산 안에 맞추기 좋습니다." },
    eoguk: { keys: ["어국"], name: "어국", area: "정동진", food: "모듬회", icon: "🍣", price: "1인 3만원 내외 (확인 필요)", q: "정동진 어국", tags: ["썬크루즈 직영", "투숙객 할인 후기"], note: "숙소 바로 옆. 걷기 싫은 날 대안입니다." },
    hwanyeo: { keys: ["환여횟집"], name: "원조 환여횟집", area: "포항 영일대", food: "포항식 물회", icon: "🥗", price: "1인 2만원대 (확인 필요)", q: "원조환여횟집", tags: ["영일대 물회 대표집"], note: "포항 해안로 189-1. 브레이크 타임이 있다는 후기가 있어 12:30 전후 도착을 권합니다." },
    haeundaeHoet: { keys: ["해운대횟집"], name: "해운대횟집", area: "해운대 미포", food: "자연산 활어회", icon: "🐟", price: "4인 기준 1인 3만원 내외 (확인 필요)", q: "해운대횟집 미포", tags: ["다이닝코드 65점", "블루라인 미포 인접"], note: "스카이캡슐을 미포에서 내린 뒤 바로 걸어갈 수 있습니다." },
    haeunHoegwan: { keys: ["해운회관"], name: "해운회관", area: "해운대 구남로", food: "숙성회", icon: "🍣", price: "1인 3만원 내외 (확인 필요)", q: "해운회관 해운대", tags: ["다이닝코드 ★4.5", "웨이팅 주의"], note: "줄이 긴 편이라 30분 이상이면 해운대횟집으로 이동하세요. 해운대역 약 500m." },
    peojuneun: { keys: ["퍼주는집"], name: "달맞이 퍼주는집", area: "해운대 달맞이", food: "숙성 모듬회 · 매운탕", icon: "🍲", price: "1인 3만원 내외 (확인 필요)", q: "퍼주는집 달맞이", tags: ["22년차 가성비 횟집"], note: "17:00 오픈. 주차장 없음(문탠로드 공영주차장)." },
    geumsu: { keys: ["금수복국"], name: "금수복국 해운대본점", area: "해운대 중동", food: "복국", icon: "🍲", price: "1인 2만원 안팎 (메뉴별 상이)", q: "금수복국 해운대본점", tags: ["미쉐린 가이드 부산 소개", "24시간 후기"], note: "숙소에서 가까운 아침 해장. 점심엔 대기가 생기니 8시 전후 방문." },
    daegutang: { keys: ["속시원한대구탕"], name: "속시원한대구탕", area: "해운대", food: "대구탕", icon: "🍲", price: "1인 1~2만원 (확인 필요)", q: "속시원한대구탕 해운대", tags: ["해운대 아침 대표"], note: "금수복국 대기가 길 때의 대안." },
    hyangchon: { keys: ["남해향촌"], name: "남해향촌", area: "남해 삼동면", food: "멸치쌈밥 · 멸치회무침", icon: "🐟", price: "세트 1인 2만원 안팎 (확인 필요)", q: "남해향촌", tags: ["대한민국 구석구석 소개", "넓은 주차장"], note: "향촌스페셜(멸치쌈밥+회무침+튀김). 멸치가 부담되면 우럭구이 세트. 09:00~21:00 (20:30 LO)." },
    baega: { keys: ["배가네멸치쌈밥"], name: "배가네멸치쌈밥 남해본점", area: "남해 삼동면", food: "죽방멸치 쌈밥", icon: "🐟", price: "1인 1.5~2만원 (확인 필요)", q: "배가네멸치쌈밥 남해본점", tags: ["독일마을 가는 길"], note: "남해향촌이 붐빌 때 대안." },
    eunseong: { keys: ["은성쌈밥"], name: "은성쌈밥", area: "남해", food: "멸치 + 꼬막 한상", icon: "🦪", price: "1인 2만원 안팎 (확인 필요)", q: "은성쌈밥 남해", tags: ["독일마을 차로 5분"], note: "멸치와 꼬막을 함께 맛볼 수 있는 집. 08:00~20:00 안내." },
    jini: { keys: ["진이식당"], name: "진이식당", area: "남해 미조항", food: "갈치조림 · 생선구이", icon: "🐟", price: "1인 2만원 안팎 (확인 필요)", q: "진이식당 미조", tags: ["미조 로컬 추천"], note: "쏠비치에서 가까운 미조항 식당. 갈치조림·생선구이 정식 후기가 좋습니다." },
    chonnom: { keys: ["남해촌놈횟집"], name: "남해촌놈횟집", area: "남해 미조", food: "회 · 갈치조림", icon: "🍣", price: "갈치조림 17,000원 · 멸치쌈밥 13,000원 (소개글 기준)", q: "남해촌놈횟집", tags: ["가격 소개글 있음"], note: "회를 원하면 이쪽. 가격은 소개글 기준이라 현장 확인." },
    buyongsan: { keys: ["부용산꼬막식당"], name: "부용산꼬막식당", area: "보성 벌교", food: "꼬막정식", icon: "🦪", price: "1인 2만원대 (확인 필요)", q: "부용산꼬막식당", tags: ["벌교 꼬막 대표", "08:30~20:00 안내"], note: "삶은꼬막·꼬막무침·꼬막전이 한상. 1월은 꼬막 제철입니다." },
    goryeo: { keys: ["고려회관"], name: "고려회관", area: "보성 벌교", food: "꼬막정식", icon: "🦪", price: "1인 2만원대 (확인 필요)", q: "고려회관 벌교", tags: ["벌교 꼬막정식"], note: "부용산꼬막식당 대안. 벌교읍 채동선로 294." },
    daseongchon: { keys: ["다성촌"], name: "다성촌", area: "보성 벌교", food: "꼬막정식 · 참꼬막", icon: "🦪", price: "1인 2만원대 (참꼬막은 사전 주문)", q: "다성촌 벌교", tags: ["벌교 초입"], note: "참꼬막을 원하면 전날 전화 주문." }
  },
  days: [
    {
      id: "d1", breakfastNote: "수원 출발 전 집에서 간단히.", date: "2027-01-25", label: "1/25 월", city: "jeongdongjin",
      title: "수원 → 정동진 · 바다부채길과 일몰",
      brief: "오전에 동쪽으로 달려 정동진에서 점심. 오후엔 해안단구 3km 바다부채길을 걷고 오션뷰 테라스에서 쉽니다.",
      hero: ["seaRoad", "jdjStation", "sunCruise"],
      photos: [
        { img: "jdj-beach", caption: "정동진 해변과 해안단구" },
        { img: "jdj-station", caption: "정동진역" },
        { img: "jdj-suncruise", caption: "썬크루즈에서 본 정동진" }
      ],
      events: [
        { time: "09:00", title: "수원 출발", link: null, noLinkReason: "출발지(집)라 지도 링크 없음", status: "예정", place: "suwon", note: "영동고속도로 → 동해고속도로, 약 3시간 · 230km. 대관령 구간 눈 예보 시 체인 준비." },
        { time: "12:15", title: "점심 · 바다마을횟집 물회", link: ["r:badamaeul"], status: "예정", meal: "lunch", place: "seaRoad", note: "정동진 도착 직후 점심. 대안: 산횟집." },
        { time: "13:30", title: "정동심곡 바다부채길 왕복", link: ["p:seaRoad"], status: "예정", place: "seaRoad", note: "정동 매표소 → 심곡 2.86km 편도 약 70분, 왕복 2시간 30분. 동절기 09:00~16:30, 매표 15:30 마감. 성인 5,000원. 풍랑특보 시 휴무." },
        { time: "16:00", title: "썬크루즈 리조트 체크인 · 오션뷰 테라스 휴식", link: ["p:sunCruise"], status: "확인 필요", place: "sunCruise", note: "(비치크루즈) 테라스 트윈룸 · 오션뷰 81㎡. 숙소명·체크인 시각 확인 필요." },
        { time: "17:00", title: "정동진역·모래시계공원 일몰 산책", link: ["p:jdjStation", "p:sandglass"], status: "선택", place: "jdjStation", note: "차로 5분. 일몰 약 17:35 전후." },
        { time: "18:30", title: "저녁 · 해돈가 해산물", link: ["r:haedonga"], status: "예정", meal: "dinner", place: "jdjStation", note: "대안: 숙소 옆 어국(모듬회)." }
      ],
      rain: "풍랑특보로 바다부채길이 닫히면 → 하슬라아트월드(차로 5분) 또는 강릉 안목해변 커피거리로 대체.",
      meals: { breakfast: [], lunch: ["badamaeul", "sanhoet"], dinner: ["haedonga", "eoguk"] },
      route: ["suwon", "seaRoad", "sunCruise", "jdjStation"],
      transit: [
        { time: "09:00", title: "수원 → 정동진 바다마을횟집", link: ["r:badamaeul"], mode: "자가용", duration: "약 3시간 · 230km", steps: ["영동고속도로 강릉 방면", "강릉JC → 동해고속도로 삼척 방면", "남강릉IC 또는 옥계IC 진출 → 정동진"], from: "suwon", to: "seaRoad" },
        { time: "16:00", title: "바다부채길 → 썬크루즈 리조트", link: ["p:sunCruise"], mode: "자가용/도보", duration: "약 5분", steps: ["정동 매표소 주차장 → 썬크루즈 리조트"], from: "seaRoad", to: "sunCruise" }
      ]
    },
    {
      id: "d2", breakfastNote: "정동진 숙소 조식 포함 여부 확인. 불포함이면 이동 중 휴게소에서 간단히.", date: "2027-01-26", label: "1/26 화", city: "busan",
      title: "정동진 일출 → 포항 물회 → 해운대 블루라인파크",
      brief: "객실에서 일출을 보고 동해안을 따라 남하. 포항에서 물회로 점심, 해운대에선 스카이캡슐로 일몰을 맞습니다.",
      hero: ["sunCruise", "pohang", "cheongsapo"],
      photos: [
        { img: "busan-skycapsule", caption: "해운대 블루라인파크 스카이캡슐" },
        { img: "busan-haeundae", caption: "해운대 해수욕장" },
        { img: "busan-night", caption: "해운대 야경" }
      ],
      events: [
        { time: "07:35", title: "썬크루즈 객실 테라스에서 일출", link: ["p:sunCruise"], status: "선택", place: "sunCruise", note: "1월 말 정동진 일출 약 07:35 전후. 날씨 확인." },
        { time: "09:30", title: "썬크루즈 체크아웃 · 포항으로 출발", link: ["p:sunCruise"], status: "예정", place: "sunCruise", note: "동해고속도로 남행, 약 3시간 · 250km." },
        { time: "12:30", title: "점심 · 원조 환여횟집 물회", link: ["r:hwanyeo"], status: "예정", meal: "lunch", place: "pohang", note: "영일대 해변 바로 앞. 식후 영일대 해상누각 짧게 산책 (선택)." },
        { time: "13:45", title: "포항 → 해운대 팔라티움", link: ["p:palatium"], status: "예정", place: "pohang", note: "약 1시간 30분." },
        { time: "15:15", title: "팔라티움 해운대 체크인", link: ["p:palatium"], status: "확정", place: "palatium", note: "Premier Suite – Ocean · 15:00 체크인." },
        { time: "16:00", title: "해변열차 미포 → 청사포", link: ["p:mipo", "p:cheongsapo"], status: "예정", place: "mipo", note: "1회권 미포 출발 10,000원 (블로그 기준). 청사포 다릿돌전망대 구경." },
        { time: "17:00", title: "스카이캡슐 청사포 → 미포 (일몰)", link: ["p:cheongsapo", "p:mipo"], status: "예약 필요", place: "cheongsapo", note: "4인승 편도 60,000원(4인 합계). 16:30~17:00 회차가 일몰 명당. 미리 예약." },
        { time: "18:15", title: "저녁 · 미포 해운대횟집", link: ["r:haeundaeHoet"], status: "예정", meal: "dinner", place: "mipo", note: "스카이캡슐 하차 후 도보. 대안: 해운회관(웨이팅 주의), 달맞이 퍼주는집." },
        { time: "20:00", title: "해운대 해변 → 동백섬·더베이101 야경", link: ["p:dongbaek", "p:thebay"], status: "선택", place: "dongbaek", note: "해변 따라 약 2km 산책." }
      ],
      rain: "비가 오면 스카이캡슐 대신 해변열차 왕복만 (실내 좌석) → 해운대 시장 구경.",
      meals: { breakfast: [], lunch: ["hwanyeo"], dinner: ["haeundaeHoet", "haeunHoegwan", "peojuneun"] },
      route: ["sunCruise", "pohang", "palatium", "mipo", "cheongsapo", "dongbaek"],
      transit: [
        { time: "09:30", title: "정동진 → 포항 원조 환여횟집", link: ["r:hwanyeo"], mode: "자가용", duration: "약 3시간 · 250km", steps: ["옥계IC → 동해고속도로 부산 방면", "포항IC 진출 → 영일대 해수욕장"], from: "sunCruise", to: "pohang" },
        { time: "13:45", title: "포항 → 해운대 팔라티움", link: ["p:palatium"], mode: "자가용", duration: "약 1시간 30분 · 110km", steps: ["동해고속도로 부산 방면", "해운대IC 진출 → 숙소 주차"], from: "pohang", to: "palatium" },
        { time: "16:00", title: "팔라티움 → 미포정거장", link: ["p:mipo"], mode: "도보", duration: "약 10~15분 (위치 확인)", steps: ["해운대 해변 동쪽 끝 미포 방향"], from: "palatium", to: "mipo" },
        { time: "16:10", title: "해변열차 미포 → 청사포", link: ["p:cheongsapo"], mode: "해변열차", duration: "약 15분", steps: ["미포정거장 탑승", "청사포정거장 하차 → 다릿돌전망대"], from: "mipo", to: "cheongsapo", infoLink: "https://www.bluelinepark.com" },
        { time: "17:00", title: "스카이캡슐 청사포 → 미포", link: ["p:mipo"], mode: "스카이캡슐", duration: "약 30분", steps: ["청사포 승강장 예약 회차 탑승", "미포 하차 → 해운대횟집 도보"], from: "cheongsapo", to: "mipo", infoLink: "https://www.bluelinepark.com" }
      ]
    },
    {
      id: "d3", date: "2027-01-27", label: "1/27 수", city: "namhae",
      title: "해운대 복국 → 남해 독일마을 → 미조항",
      brief: "복국으로 아침을 먹고 남해로. 멸치쌈밥 점심 뒤 독일마을·원예예술촌을 걷고, 남해 끝 미조의 쏠비치에서 묵습니다.",
      hero: ["germanVillage", "gardenVillage", "solBeach"],
      photos: [
        { img: "namhae-german2", caption: "남해 독일마을 광장" },
        { img: "namhae-german", caption: "독일마을 주황 지붕 집들" }
      ],
      events: [
        { time: "08:00", title: "아침 · 금수복국 해운대본점", link: ["r:geumsu"], status: "예정", meal: "breakfast", place: "palatium", note: "숙소에서 가까움. 대안: 속시원한대구탕." },
        { time: "09:00", title: "동백섬 해안 산책로", link: ["p:dongbaek"], status: "선택", place: "dongbaek", note: "누리마루·등대까지 한 바퀴 약 40분." },
        { time: "10:30", title: "팔라티움 체크아웃 · 남해로 출발", link: ["p:palatium"], status: "확정", place: "palatium", note: "체크아웃 11:00. 남해고속도로, 약 2시간 · 150km." },
        { time: "12:40", title: "점심 · 남해향촌 멸치쌈밥", link: ["r:hyangchon"], status: "예정", meal: "lunch", place: "germanVillage", note: "대안: 배가네멸치쌈밥, 은성쌈밥." },
        { time: "14:00", title: "남해 독일마을", link: ["p:germanVillage"], status: "예정", place: "germanVillage", note: "언덕 마을 산책 · 파독전시관 · 물건항 전망." },
        { time: "15:00", title: "남해 원예예술촌", link: ["p:gardenVillage"], status: "선택", place: "gardenVillage", note: "독일마을 바로 위. 운영일·입장료 확인." },
        { time: "15:50", title: "물건방조어부림 해안 숲", link: ["p:mulgeon"], status: "선택", place: "mulgeon", note: "차로 3분, 짧은 산책." },
        { time: "16:30", title: "쏠비치 남해 체크인", link: ["p:solBeach"], status: "확인 필요", place: "solBeach", note: "디럭스 뷰프리 2더블 · 15:00 체크인 · 조식 불포함. 예약 완료 여부 확인 (무료취소 1/22 전)." },
        { time: "17:30", title: "미조항 일몰 산책", link: ["p:mijo"], status: "선택", place: "mijo", note: "숙소에서 차로 약 5분." },
        { time: "18:30", title: "저녁 · 진이식당 갈치조림", link: ["r:jini"], status: "예정", meal: "dinner", place: "mijo", note: "대안: 남해촌놈횟집(회), 리조트 내 비스트로게미." }
      ],
      rain: "비가 오면 독일마을 파독전시관(실내) 위주로 짧게 → 리조트에서 휴식.",
      meals: { breakfast: ["geumsu", "daegutang"], lunch: ["hyangchon", "baega", "eunseong"], dinner: ["jini", "chonnom"] },
      route: ["palatium", "germanVillage", "gardenVillage", "mulgeon", "solBeach", "mijo"],
      transit: [
        { time: "10:30", title: "해운대 → 남해향촌 (독일마을 인근)", link: ["r:hyangchon"], mode: "자가용", duration: "약 2시간 · 150km", steps: ["남해고속도로 순천 방면", "사천IC 진출 → 삼천포대교·창선대교 → 삼동면 물건리"], from: "palatium", to: "germanVillage" },
        { time: "16:10", title: "독일마을 → 쏠비치 남해", link: ["p:solBeach"], mode: "자가용", duration: "약 25분", steps: ["물미해안도로 따라 미조면"], from: "mulgeon", to: "solBeach" }
      ]
    },
    {
      id: "d4", breakfastNote: "미조항 식당 또는 휴게소에서 간단히. 쏠비치 조식은 1인 60,000원으로 예산(3만원) 초과.", date: "2027-01-28", label: "1/28 목", city: "mokpo",
      title: "남해 다랭이마을 → 순천만 → 벌교 꼬막 → 보성 녹차밭 → 목포",
      brief: "아침엔 남해 바닷가 계단식 논 다랭이마을을 걷고, 서쪽으로 가며 순천만 갈대밭·제철 벌교 꼬막·보성 녹차밭을 들른 뒤 유달산 근처 장인어른 댁에 도착합니다.",
      hero: ["daraengi", "suncheonBay", "boseongTea"],
      photos: [
        { img: "namhae-daraengi", caption: "남해 가천 다랭이마을" },
        { img: "suncheon-bay", caption: "순천만습지" },
        { img: "boseong-tea", caption: "보성 녹차밭" }
      ],
      events: [
        { time: "08:00", title: "아침 · 미조항 식당 또는 간단히", link: ["p:mijo"], status: "예정", meal: "breakfast", place: "mijo", note: "리조트 조식은 1인 60,000원으로 예산(3만원) 초과." },
        { time: "09:00", title: "쏠비치 체크아웃 · 다랭이마을로 출발", link: ["p:solBeach", "p:daraengi"], status: "예정", place: "solBeach", note: "남해 남쪽 해안도로, 약 40분." },
        { time: "09:40", title: "남해 가천 다랭이마을", link: ["p:daraengi"], status: "예정", place: "daraengi", note: "바다로 흘러내리는 108층 계단식 논. 바닷가 산책로·출렁다리·암수바위까지 약 1시간. 길이 가파르니 편한 신발." },
        { time: "10:40", title: "다랭이마을 → 순천만", link: ["p:suncheonBay"], status: "예정", place: "daraengi", note: "남해대교 → 하동 → 광양, 약 1시간 30분." },
        { time: "12:10", title: "순천만습지 갈대길", link: ["p:suncheonBay"], status: "예정", place: "suncheonBay", note: "갈대 데크길 약 1시간. 시간이 되면 용산전망대(왕복 +40분). 겨울엔 흑두루미 관찰 가능." },
        { time: "13:50", title: "점심 · 벌교 부용산꼬막식당", link: ["r:buyongsan"], status: "예정", meal: "lunch", place: "beolgyo", note: "1월 제철 꼬막정식. 대안: 고려회관, 다성촌. 늦은 점심이라 아침을 든든히." },
        { time: "15:15", title: "보성 대한다원 녹차밭", link: ["p:boseongTea"], status: "예정", place: "boseongTea", note: "삼나무길과 계단식 차밭 약 1시간. 녹차 아이스크림. 동절기 운영시간 확인." },
        { time: "16:15", title: "보성 → 목포 (장인어른 댁)", link: null, noLinkReason: "도착지가 개인 댁이라 지도 링크 없음", status: "예정", place: "boseongTea", note: "약 1시간 20분." },
        { time: "18:00", title: "장인어른 댁 도착 · 저녁", link: null, noLinkReason: "개인 댁이라 지도 링크 없음", status: "확정", place: "yudalsan", note: "유달산 근처." }
      ],
      rain: "비가 오면 다랭이마을은 전망대에서 사진만 → 순천만습지 대신 순천만국가정원 실내 전시 → 벌교로.",
      meals: { breakfast: [], lunch: ["buyongsan", "goryeo", "daseongchon"], dinner: [] },
      route: ["solBeach", "daraengi", "suncheonBay", "beolgyo", "boseongTea", "yudalsan"],
      transit: [
        { time: "09:00", title: "쏠비치 남해 → 다랭이마을", link: ["p:daraengi"], mode: "자가용", duration: "약 40분 · 30km", steps: ["미조면 → 남면 해안도로(남해 남쪽 바래길 방향)", "가천 다랭이마을 공영주차장"], from: "solBeach", to: "daraengi" },
        { time: "10:40", title: "다랭이마을 → 순천만습지", link: ["p:suncheonBay"], mode: "자가용", duration: "약 1시간 30분 · 95km", steps: ["남해읍 → 남해대교 → 하동", "남해고속도로 순천 방면 → 순천IC → 순천만습지"], from: "daraengi", to: "suncheonBay" },
        { time: "13:20", title: "순천만 → 벌교 부용산꼬막식당", link: ["r:buyongsan"], mode: "자가용", duration: "약 30분", steps: ["국도 2호선 벌교 방면"], from: "suncheonBay", to: "beolgyo" },
        { time: "14:50", title: "벌교 → 보성 대한다원", link: ["p:boseongTea"], mode: "자가용", duration: "약 30분", steps: ["보성읍 → 녹차로"], from: "beolgyo", to: "boseongTea" },
        { time: "16:15", title: "보성 → 목포 (장인어른 댁)", link: null, noLinkReason: "도착지가 개인 댁이라 지도 링크 없음", mode: "자가용", duration: "약 1시간 20분 · 90km", steps: ["국도 2호선 → 남해고속도로(영암순천) 목포 방면", "목포 원도심 → 유달산"], from: "boseongTea", to: "yudalsan" }
      ]
    }
  ],
  photoCredits: {"jdj-station": {"title": "Jeongdongjin Station.jpg", "artist": "Showtime2027", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Jeongdongjin_Station.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Jeongdongjin_Station.jpg/960px-Jeongdongjin_Station.jpg"}, "jdj-beach": {"title": "Jeongdongjin (2006).jpg", "artist": "Masterhatch", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Jeongdongjin_(2006).jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Jeongdongjin_%282006%29.jpg/960px-Jeongdongjin_%282006%29.jpg"}, "jdj-suncruise": {"title": "Overlooking Jeongdongjin, South Korea, view from Sun Cruise Hotel and Resort.jpg", "artist": "elaine ross baylon from Quezon City, Philippines", "license": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Overlooking_Jeongdongjin,_South_Korea,_view_from_Sun_Cruise_Hotel_and_Resort.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Overlooking_Jeongdongjin%2C_South_Korea%2C_view_from_Sun_Cruise_Hotel_and_Resort.jpg"}, "busan-skycapsule": {"title": "Sky Capsule train at Haeundae Blueline Park, Busan.jpg", "artist": "VN.NguyenDucDuy", "license": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Sky_Capsule_train_at_Haeundae_Blueline_Park,_Busan.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Sky_Capsule_train_at_Haeundae_Blueline_Park%2C_Busan.jpg/960px-Sky_Capsule_train_at_Haeundae_Blueline_Park%2C_Busan.jpg"}, "busan-haeundae": {"title": "Haeundae Beach in Busan.jpg", "artist": "StephNurnberg", "license": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Haeundae_Beach_in_Busan.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Haeundae_Beach_in_Busan.jpg/960px-Haeundae_Beach_in_Busan.jpg"}, "busan-night": {"title": "Haeundae Beach NightView.jpg", "artist": "Haeundae District Municipality", "license": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Haeundae_Beach_NightView.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Haeundae_Beach_NightView.jpg/960px-Haeundae_Beach_NightView.jpg"}, "namhae-german": {"title": "View of German Village in Namhae, South Korea.jpg", "artist": "Choi2451", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:View_of_German_Village_in_Namhae,_South_Korea.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/View_of_German_Village_in_Namhae%2C_South_Korea.jpg/960px-View_of_German_Village_in_Namhae%2C_South_Korea.jpg"}, "namhae-german2": {"title": "German Village in Namhae, South Korea on August 31st, 2019.jpg", "artist": "Choi2451", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:German_Village_in_Namhae,_South_Korea_on_August_31st,_2019.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/German_Village_in_Namhae%2C_South_Korea_on_August_31st%2C_2019.jpg/960px-German_Village_in_Namhae%2C_South_Korea_on_August_31st%2C_2019.jpg"}, "namhae-daraengi": {"title": "Gacheon Daraengi Village, Namhae on September 1st, 2019.jpg", "artist": "Choi2451", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Gacheon_Daraengi_Village,_Namhae_on_September_1st,_2019.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Gacheon_Daraengi_Village%2C_Namhae_on_September_1st%2C_2019.jpg/960px-Gacheon_Daraengi_Village%2C_Namhae_on_September_1st%2C_2019.jpg"}, "suncheon-bay": {"title": "Suncheon Ecological Bay- 순천만습지.jpg", "artist": "Joycekim77", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Suncheon_Ecological_Bay-_%EC%88%9C%EC%B2%9C%EB%A7%8C%EC%8A%B5%EC%A7%80.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Suncheon_Ecological_Bay-_%EC%88%9C%EC%B2%9C%EB%A7%8C%EC%8A%B5%EC%A7%80.jpg/960px-Suncheon_Ecological_Bay-_%EC%88%9C%EC%B2%9C%EB%A7%8C%EC%8A%B5%EC%A7%80.jpg"}, "boseong-tea": {"title": "Boseong Green Tea Field.jpg", "artist": "Jakob Reichmann", "license": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Boseong_Green_Tea_Field.jpg", "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Boseong_Green_Tea_Field.jpg/960px-Boseong_Green_Tea_Field.jpg"}},
  hotels: [
    { id: "h1", link: ["p:sunCruise"], night: "1/25 (1박)", city: "정동진", name: "썬크루즈 리조트 (추정) · (비치크루즈) 테라스 트윈룸", status: "확인 필요", detail: "오션뷰 81㎡ · 킹베드 2 · 주차 포함 · 고층·조용한 객실 요청", place: "sunCruise" },
    { id: "h2", link: ["p:palatium"], night: "1/26 (1박)", city: "부산 해운대", name: "팔라티움 해운대 바이 소노펠리체", status: "확정", detail: "Premier Suite – Ocean Double 2 Singles · 성인 4명 · 15:00 체크인 / 11:00 체크아웃", place: "palatium" },
    { id: "h3", link: ["p:solBeach"], night: "1/27 (1박)", city: "남해 미조면", name: "쏠비치 남해", status: "확인 필요", detail: "디럭스 뷰프리 2더블 · 성인 4명 · 15:00 / 11:00 · 조식 불포함(1인 60,000원) · 1/22 전 무료취소", place: "solBeach" },
    { id: "h4", link: null, noLinkReason: "개인 댁이라 지도 링크 없음", night: "1/28", city: "목포", name: "장인어른 댁 (유달산 근처)", status: "확정", detail: "저녁 도착", place: "yudalsan" }
  ],
  tasks: [
    { id: "t-solbeach", due: "2027-01-21", title: "쏠비치 남해 예약 완료 여부 확인", how: "첨부 화면은 '예약하기' 직전 화면. 아고다 앱에서 확정 확인 (무료취소 1/22 전)." },
    { id: "t-suncruise", due: "2027-01-20", title: "정동진 숙소명·체크인/아웃 시각·조식 확인", how: "아고다 예약 정보 → 숙소 정보 탭." },
    { id: "t-skycapsule", due: "2027-01-22", title: "블루라인파크 스카이캡슐 예약 (1/26 16:30~17:00, 청사포→미포, 4인승)", how: "bluelinepark.com · 탑승 3일 전까지 전액 환불.", link: "https://www.bluelinepark.com" },
    { id: "t-kakao", due: "2027-01-23", title: "식당 카카오맵 평점(4.0↑·리뷰 100↑)·영업일 확인", how: "식당 탭의 '카카오맵' 링크로 각 후보를 열어 확인. 기준 미달이면 대안으로 교체." },
    { id: "t-daseong", due: "2027-01-27", title: "(선택) 다성촌 참꼬막 사전 주문", how: "참꼬막을 원하면 전날 전화." },
    { id: "t-searoad", due: "2027-01-25", title: "바다부채길 운영 여부 확인 (풍랑특보)", how: "아침에 공식 누리집 확인.", link: "https://searoad.gtdc.or.kr" },
    { id: "t-snow", due: "2027-01-25", title: "대관령·영동고속도로 눈 예보 확인", how: "필요하면 체인/스노우 장비 준비." },
    { id: "t-inlaws", due: "2027-01-28", title: "장인어른 댁에 도착 예정 시간(18시 전후) 연락", how: "보성 출발(16:15) 때 한 번 더 연락." }
  ]
};
