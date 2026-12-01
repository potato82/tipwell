/* 배포 설정. 바꾼 뒤에는 다시 빌드·배포한다 (web/deploy.sh).
 * SIGNUP_ENDPOINT: 출시 알림을 저장할 Google Apps Script 웹 앱 주소(…/exec).
 *   비어 있으면 신청 양식을 보여주지 않는다. 만드는 방법은 web/signup-apps-script.gs 맨 위 참고.
 * CF_BEACON_TOKEN: Cloudflare Web Analytics 사이트 토큰. 비어 있으면 집계 코드를 넣지 않는다.
 * CONTACT_EMAIL: 개인정보 처리방침(/privacy/)에 공개로 적을 연락처. 비어 있으면 처리방침 페이지를 만들지 않는다. */
window.TIPWELL_CONFIG = {
  SIGNUP_ENDPOINT: '',
  CF_BEACON_TOKEN: '',
  CONTACT_EMAIL: 'potato82@naver.com'
};
