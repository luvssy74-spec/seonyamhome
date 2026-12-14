// ===== 링크 페이지 설정 =====
// 이 파일만 고치면 페이지 내용이 바뀝니다. (상품 추가는 "상품추가.bat"을 써도 됩니다)
window.PAGE = {
  name: "서냠홈",                                   // 페이지 이름
  intro: "예비신부의 신혼집·혼수 꿀템",             // 소개 첫 줄
  intro2: "좁은 집도 넓게, 살림은 편하게",          // 소개 둘째 줄
  avatar: "avatar.jpg",                             // 프로필 사진 파일 (없으면 이름 첫 글자 표시)
  instagram: "https://www.instagram.com/seonyamhome/",
  disclosure: "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
  // 상단 배너 (안 쓰려면 null)
  banner: {
    badge: "신규 오픈",
    title: "⏰ [실시간] 최저가 제품 정보 받기 ⏰",
    url: "https://www.instagram.com/seonyamhome/",
    image: ""
  }
};

// ===== 상품 목록 =====
// no: 영상 번호 (릴스에서 "○번 검색" 안내할 번호), name: 상품명,
// url: 쿠팡파트너스 링크 (link.coupang.com/...), image: 상품 사진 주소(선택)
window.PRODUCTS = [
  { no: 3, name: "예시) 노트북 트리플 모니터", url: "#", image: "" },
  { no: 2, name: "예시) 무선 자동센서 휴지통", url: "#", image: "" },
  { no: 1, name: "예시) 접이식 빨래 건조대", url: "#", image: "" }
];
