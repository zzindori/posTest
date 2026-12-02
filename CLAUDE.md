# 포스연습 (posTest) — 베이커리 POS 연습 PWA
- 배포: GitHub Pages https://zzindori.github.io/posTest/ (main push → .github/workflows/deploy.yml)
- 데이터: **phone 서버** https://phone.wowhit.org/pos-api (2026-12-02~, 서버 코드 ~/dev/workspace/phonedev/phone/posapi/posapi.py).
  예전 Supabase(xxkqyoduesuzvhuqxvnl, pingWay와 공유)는 응답 13~26초로 느려 버림 — update.sql은 그 시절 것.
- 앱은 폰에 메뉴를 저장(localStorage)해 두고 서버를 3초만 기다림 → 서버가 죽어도 한 번 연 폰은 열림. 메뉴 수정은 SSE로 다른 폰에 실시간 반영.
- 정적 파일 바꾸면 service-worker.js의 CACHE_NAME 올릴 것.
