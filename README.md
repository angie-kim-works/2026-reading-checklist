# 토독토독 2026 독서 정산표

모바일에서 1년 독서 정산표를 작성하고 이미지로 저장하는 페이지예요.

## 파일 구성 
- `index.html` — 화면 전체 (작성, 미리보기, 이미지 저장)
- `api/books.js` — 카카오 책 검색을 대신 호출하는 Vercel 서버 함수
- `fonts/` — Pretendard, Galmuri11 (둘 다 SIL OFL 라이선스, 라이선스 파일 포함)

## 배포 (Vercel)
1. 이 저장소를 Vercel에서 Import 해요. 프레임워크는 **Other**, 빌드 설정은 비워 둬요.
2. Settings → Environment Variables 에 `KAKAO_REST_API_KEY` 를 추가해요.
   (카카오 디벨로퍼스 → 내 애플리케이션 → [앱] → [플랫폼 키] → REST API 키)
3. 환경변수를 넣은 뒤에는 Deployments 에서 **Redeploy** 해야 적용돼요.

키는 코드나 저장소에 넣지 않아요.
