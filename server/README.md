# 서버 연결
Cloudflare 계정에서 D1 생성: npx wrangler d1 create gubgoo-christmas
server/wrangler.toml database_id 교체. server 디렉터리에서 npx wrangler d1 execute gubgoo-christmas --remote --file schema.sql
npx wrangler secret put PIN_PEPPER (충분히 긴 무작위 문자열)
npx wrangler secret put EVENT_CODE (사내에만 공유할 참여 코드)
npx wrangler deploy
GitHub Settings > Secrets and variables > Actions > Variables: VITE_API_URL = 배포된 Workers HTTPS URL. Pages workflow 재실행.
이름은 표시 이름이며 동명이인은 닉네임을 구분해 사용. PIN은 저강도 이벤트 인증으로 실제 회사 비밀번호 재사용 금지. 공개 사이트에서 주민 이름은 참여 코드와 로그인으로 보호. 사내 코드 유출 시 이름 사칭 가능하므로 정식 사내 인증 대체 불가. 이벤트 종료 시 D1 삭제 권장.
