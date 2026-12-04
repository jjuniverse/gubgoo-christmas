# 서버 연결
Cloudflare 계정에서 D1 생성: npx wrangler d1 create gubgoo-christmas
server/wrangler.toml database_id 교체. server 디렉터리에서 npx wrangler d1 execute gubgoo-christmas --remote --file schema.sql
npx wrangler secret put PIN_PEPPER (충분히 긴 무작위 문자열)
npx wrangler deploy
Pages 워크플로우에 Worker URL이 설정되어 있습니다. 변경 시 .github/workflows/pages.yml 수정 후 재배포.
이름은 표시 이름이며 동명이인은 닉네임을 구분해 사용. PIN은 저강도 이벤트 인증으로 실제 회사 비밀번호 재사용 금지. 공개 사이트이므로 누구나 가입하여 주민 이름과 직무를 조회할 수 있고 이름 사칭이 가능함. 사내 닉네임 사용 권장. 정식 사내 인증 대체 불가. 이벤트 종료 시 D1 삭제 권장.
