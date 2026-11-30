/* Tipwell 팁 규칙과 문구 — 웹 페이지의 단일 원본.
 * 디자인 시안(design/project/TipNow.dc.html)과 테스트 도구(tools/receipt-test)는
 * 같은 값을 따로 들고 있으므로, 바꾼 뒤에는 `node web/check-parity.mjs` 로 맞춰 본다. */
(function (root) {
  var TYPES = [
    { k: 'sit', mode: 'pct', range: '18–22%', def: 20, must: 'expected', note: 'pretax', icon: 'M5 3v6a3 3 0 0 0 6 0V3M8 12v9M8 3v5M18 21V3c-2 0-3.5 2.5-3.5 6.5V14H18' },
    { k: 'bar', mode: 'pct', range: '18–22%', def: 20, must: 'expected', note: 'pretax', icon: 'M5 4h14l-7 8zM12 12v8M8 20h8' },
    { k: 'coffee', mode: 'flat', range: '$1–2', def: 1.5, must: 'optional', note: 'counter', icon: 'M4 9h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v2M12 3v2' },
    { k: 'takeout', mode: 'flat', range: '$0–2', def: 1, must: 'optional', note: 'counter', icon: 'M4 9h16l-2 11H6zM8 9l2-5M16 9l-2-5' },
    { k: 'delivery', mode: 'pct', range: '15–20%', def: 18, min: 4, must: 'expected', note: 'pretax', icon: 'M5 8h14l-1.2 12H6.2zM9 8V7a3 3 0 0 1 6 0v1' },
    { k: 'salon', mode: 'pct', range: '18–22%', def: 20, must: 'expected', note: 'pretax', icon: 'M8.1 8.1L20 20M14.5 9.5L20 4M8.1 15.9L12 12M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' },
    { k: 'ride', mode: 'pct', range: '15–20%', def: 15, must: 'customary', note: 'pretax', icon: 'M5 17v-5l2-5h10l2 5v5zM5 17v2M19 17v2M8 14h.01M16 14h.01' },
    { k: 'hotel', mode: 'flat', range: '$3–5', def: 5, must: 'expected', note: 'hotel', icon: 'M4 17h16M6 17a6 6 0 0 1 12 0M12 8V6M10 6h4' }
  ];

  var STR = {
    en: {
      htmlLang: 'en', path: '/',
      metaTitle: 'What should I tip? A US tipping guide · Tipwell',
      metaDesc: 'Pick where you are and see what is normal to tip in the US: restaurants, bars, coffee counters, delivery, salons, rideshare and hotels.',
      brandNote: 'US tipping guide',
      langLabel: 'Language',
      title: 'What should I tip?',
      lead: 'Pick where you are. We’ll tell you what’s normal in the US.',
      where: 'Where are you?',
      billLabel: 'Bill before tax',
      billOptional: 'optional',
      billHint: 'Tips are based on the amount before tax.',
      usually: 'Usual in the US',
      mustLabel: 'Do I have to tip?',
      level: { expected: 'Expected', customary: 'Customary', optional: 'Optional' },
      types: { sit: 'Sit-down', bar: 'Bar', coffee: 'Coffee counter', takeout: 'Takeout', delivery: 'Delivery app', salon: 'Salon & barber', ride: 'Rideshare', hotel: 'Hotel & valet' },
      must: {
        sit: 'Yes. Servers earn most of their pay from tips.',
        bar: 'Yes. $1–2 a drink, or 18–22% of the tab.',
        coffee: 'Optional. $1 or rounding up is common; skipping is fine.',
        takeout: 'Optional. Nothing is fine; add $1–2 for big or tricky orders.',
        delivery: 'Yes. At least $4, more for bad weather or long trips.',
        salon: 'Yes. 18–22%, and tip the person who washed your hair too.',
        ride: 'Usually. 15–20% in the app after the ride.',
        hotel: 'Yes. Housekeeping $3–5 a night; valet $3–5 when the car comes back.'
      },
      note: {
        counter: 'Tablets often start at 20%. At a counter, “Custom” or “No tip” is fine.',
        pretax: 'Tip on the pre-tax amount. Printed tip lines often use the after-tax total.',
        hotel: 'Leave housekeeping tips daily; the staff can change.'
      },
      sugLabel: 'Suggested tip',
      sugPctOf: function (p, b) { return p + '% of ' + b; },
      sugPctNoBill: function (p) { return p + '% of the pre-tax bill'; },
      sugMin: function (m) { return 'at least ' + m; },
      sugFlat: 'a flat amount, not a percentage',
      sugAddBill: 'Add the bill to see the amount.',
      totalLine: function (b, tot) { return 'Bill ' + b + ' + tip = ' + tot + ' before tax'; },
      pitch: {
        a: { h: 'Know what to tip, every time', p: 'The Tipwell app keeps this guide in your pocket, reads your receipt to suggest a tip, and keeps a monthly tip budget on pace.' },
        b: { h: 'See where your tips and spending go', p: 'Snap a receipt and Tipwell suggests the tip, then keeps the record: a monthly recap of where your money really goes.' }
      },
      features: ['Scan a receipt, get a tip on the pre-tax amount', 'A monthly tip budget that warns you before it runs out', 'A recap of where your money goes, in English or 한국어'],
      soon: 'Coming to iPhone and Android.',
      signupLabel: 'Email me when the app launches',
      signupPlaceholder: 'you@example.com',
      signupBtn: 'Notify me',
      signupConsent: 'We’ll email you once when the app launches. Nothing else.',
      signupOk: 'Thanks! We’ll let you know when it’s out.',
      signupBad: 'Please check the email address.',
      signupErr: 'Couldn’t save that. Please try again.',
      disclaimer: 'Norms vary by city and service. This is a guide, not a rule: you can always tip more or less.',
      footer: 'Tipwell (working name) · A tipping guide for the US'
    },
    ko: {
      htmlLang: 'ko', path: '/ko/',
      metaTitle: '미국 팁, 얼마 줘야 할까? 업종별 팁 가이드 · Tipwell',
      metaDesc: '지금 있는 곳을 고르면 미국에서 보통 얼마를 주는지 알려드려요. 레스토랑, 바, 카페, 배달, 미용실, 차량 호출, 호텔까지.',
      brandNote: '미국 팁 가이드',
      langLabel: '언어',
      title: '얼마를 줘야 할까요?',
      lead: '지금 있는 곳을 고르면, 미국에서 보통 얼마 주는지 알려드려요.',
      where: '어디에 계세요?',
      billLabel: '세전 금액',
      billOptional: '선택',
      billHint: '팁은 세금을 빼기 전 금액을 기준으로 해요.',
      usually: '미국 관례',
      mustLabel: '꼭 줘야 하나요?',
      level: { expected: '거의 필수', customary: '보통 줘요', optional: '선택' },
      types: { sit: '레스토랑', bar: '바', coffee: '카페 카운터', takeout: '포장', delivery: '배달 앱', salon: '미용실', ride: '차량 호출', hotel: '호텔·발레' },
      must: {
        sit: '네. 서버는 급여 대부분을 팁으로 받아요.',
        bar: '네. 한 잔에 $1–2, 또는 계산서의 18–22%.',
        coffee: '선택이에요. $1 정도나 잔돈 올림이 흔하고, 안 줘도 괜찮아요.',
        takeout: '선택이에요. 안 줘도 되고, 주문이 크거나 까다로우면 $1–2.',
        delivery: '네. 최소 $4, 날씨가 나쁘거나 멀면 더 줘요.',
        salon: '네. 18–22%. 머리를 감겨 준 사람이 따로 있으면 그분께도요.',
        ride: '보통 줘요. 탑승 후 앱에서 15–20%.',
        hotel: '네. 객실 청소는 1박에 $3–5, 발레는 차를 받을 때 $3–5.'
      },
      note: {
        counter: '결제 태블릿이 20%부터 보여줘도, 카운터에서는 “Custom”이나 “No tip”을 눌러도 괜찮아요.',
        pretax: '팁은 세금 전 금액 기준이에요. 영수증에 인쇄된 추천 팁은 세후 기준인 경우가 많아요.',
        hotel: '청소 팁은 매일 두세요. 담당자가 바뀔 수 있어요.'
      },
      sugLabel: '추천 팁',
      sugPctOf: function (p, b) { return b + '의 ' + p + '%'; },
      sugPctNoBill: function (p) { return '세전 금액의 ' + p + '%'; },
      sugMin: function (m) { return '최소 ' + m; },
      sugFlat: '비율이 아니라 정액으로 줘요',
      sugAddBill: '금액을 넣으면 얼마인지 계산해 드려요.',
      totalLine: function (b, tot) { return '금액 ' + b + ' + 팁 = ' + tot + ' (세금 별도)'; },
      pitch: {
        a: { h: '언제 어디서든, 팁 고민 끝', p: 'Tipwell 앱은 이 가이드를 주머니에 넣어 주고, 영수증을 찍으면 팁을 제안하고, 한 달 팁 예산이 바닥나지 않게 지켜 줘요.' },
        b: { h: '팁과 소비, 어디로 가는지 한눈에', p: '영수증을 찍으면 팁을 제안하고 기록까지 남겨요. 매달 내 돈이 어디로 가는지 정리해 드려요.' }
      },
      features: ['영수증을 찍으면 세전 금액 기준으로 팁 제안', '한 달 팁 예산이 바닥나기 전에 미리 알림', '내 돈이 어디로 가는지 월말 정리, 한국어와 English 지원'],
      soon: 'iPhone과 Android로 나올 예정이에요.',
      signupLabel: '앱이 나오면 이메일로 알려 주세요',
      signupPlaceholder: 'you@example.com',
      signupBtn: '알림 받기',
      signupConsent: '앱 출시 때 한 번만 이메일을 보내요. 다른 용도로 쓰지 않아요.',
      signupOk: '고마워요! 앱이 나오면 알려 드릴게요.',
      signupBad: '이메일 주소를 확인해 주세요.',
      signupErr: '저장하지 못했어요. 다시 시도해 주세요.',
      disclaimer: '도시와 서비스에 따라 관례가 달라요. 정답이 아니라 안내예요. 상황에 따라 더 주거나 덜 줘도 돼요.',
      footer: 'Tipwell (가칭) · 미국 팁 가이드'
    }
  };

  root.TIP_RULES = { TYPES: TYPES, STR: STR, DEFAULT_TYPE: 'coffee' };
})(typeof window !== 'undefined' ? window : globalThis);
