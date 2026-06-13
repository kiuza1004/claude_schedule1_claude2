# CLAUDE.md

## 환경
- `gh` CLI 미설치 → GitHub API는 `curl`로 직접 호출
- 플랫폼: Windows 11, Shell: bash (Unix 문법 사용)

## 실행
- 테스트: `npm test` (경로: `D:\AI CLAUDE\claude_schedule2`)
- 서버: `npm run build && npm start` → http://localhost:3000
- 서버 진입점: `src/server.ts` → `dist/server.js`

## 코드 규칙
- TypeScript strict 모드 활성화 — `any` 사용 금지, 인터페이스 정의 필수
- `src/data.json`은 런타임 파일 (gitignore 처리됨, 직접 편집 금지)

## GitHub
- 저장소: https://github.com/kiuza1004/claude_schedule1_claude2
- package.json의 repository URL은 구 저장소 URL 유지 (의도적)
