# 서버 연결
Cloudflare 계정에서 D1 생성: npx wrangler d1 create gubgoo-christmas
server/wrangler.toml database_id 교체. server 디렉터리에서 npx wrangler d1 execute gubgoo-christmas --remote --file schema.sql
npx wrangler secret put PIN_PEPPER (충분히 긴 무작위 문자열)
npx wrangler deploy
Pages 워크플로우에 Worker URL이 설정되어 있습니다. 변경 시 .github/workflows/pages.yml 수정 후 재배포.
로그인 없이 공개 주민 조회 및 등록. 삭제용 숫자 4자리는 서버에서 해시 비교하고 시도 횟수를 제한합니다. 기존 D1 테이블 및 PIN_PEPPER 유지. 기존 sessions 테이블은 호환성을 위해 남겨두며 신규 세션은 생성하지 않습니다. 공개 사이트이므로 닉네임 사용 권장. 이벤트 종료 시 데이터 삭제 권장.
