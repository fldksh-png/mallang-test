/* 사이트 설정 — 여기만 고치면 돼요 */
window.MALLANG_CONFIG = {
  SITE_NAME: '말랑마을 심리테스트',
  SITE_URL: 'https://fldksh-png.github.io/mallang-test/', // 끝에 / 꼭 붙이기
  KAKAO_JS_KEY: '4d8f0396006588f0245355925b573994',

  // ── 방문자 분석: 구글 애널리틱스 측정 ID (예: 'G-ABC123XYZ') ──
  GA4_ID: 'G-T630YT83KK',

  // ── 카카오 애드핏: 광고 단위 ID (예: 'DAN-xxxxxxxxxxxx') ──
  // 크기는 애드핏에서 광고 단위를 만들 때 고른 크기와 같아야 해요.
  ADFIT: {
    enabled: false,
    units: {
      home:          { id: '', w: 320, h: 100 }, // 첫 화면 시작 버튼 아래
      result:        { id: '', w: 300, h: 250 }, // 결과 설명 중간
      result_bottom: { id: '', w: 320, h: 100 }, // 결과 맨 아래
    },
  },

  // ── 쿠팡 파트너스 ──
  COUPANG: {
    enabled: false,
    disclosure: '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',
    // 유형별 추천 상품 (모든 테스트 공통). 캐릭터id: { name, url }
    // 예: whale: { name: '감성 무드등', url: 'https://link.coupang.com/a/xxxxx' },
    links: {},
    // 다이나믹 배너 (선택): 쿠팡에서 받은 iframe 코드의 src 주소
    banner: { src: '', w: 320, h: 100 },
  },
};
