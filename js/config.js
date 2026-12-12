/* 사이트 설정 — 여기만 고치면 돼요 */
window.MALLANG_CONFIG = {
  SITE_NAME: '말랑마을 심리테스트',
  SITE_URL: 'https://fldksh-png.github.io/mallang-test/', // 끝에 / 꼭 붙이기
  KAKAO_JS_KEY: '4d8f0396006588f0245355925b573994',

  // ── 수익화 (나중에 켜기) ──────────────────────────────
  COUPANG: {
    enabled: false,
    disclosure: '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',
    // 결과별 추천 상품: { 테스트id: { 캐릭터id: { name: '상품명', url: 'https://link.coupang.com/...' } } }
    links: {},
  },
  ADFIT: {
    enabled: false,
    // 카카오 애드핏 광고 단위 ID (예: 'DAN-xxxxxxxx')
    units: { home: '', result: '' },
  },
};
