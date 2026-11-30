// Vercel 서버리스 함수: 카카오(다음) 책 검색 API로 제목 검색
// 환경변수: Vercel 프로젝트 Settings → Environment Variables 에 KAKAO_REST_API_KEY 추가
//   (카카오 개발자 사이트 → 내 애플리케이션 → 앱 키 → "REST API 키")
//   GET /api/books?title=소년이 온다  →  [{ title, author, publisher, cover, isbn }]

export default async function handler(req, res) {
  const key = process.env.KAKAO_REST_API_KEY;
  if (!key) return res.status(500).json({ error: 'KAKAO_REST_API_KEY is not set' });

  const title = String(req.query.title || '').trim().slice(0, 100);
  if (!title) return res.json([]);

  const api = new URL('https://dapi.kakao.com/v3/search/book');
  api.searchParams.set('query', title);
  api.searchParams.set('target', 'title'); // 제목으로만 검색
  api.searchParams.set('size', '20');

  let r;
  try {
    r = await fetch(api, { headers: { Authorization: `KakaoAK ${key}` } });
  } catch {
    return res.status(502).json({ error: 'kakao unreachable' });
  }
  if (!r.ok) return res.status(502).json({ error: `kakao ${r.status}` });

  const data = await r.json();
  const books = (data.documents || []).map(d => ({
    title: d.title,
    author: (d.authors || []).join(', '),
    publisher: d.publisher || '',
    cover: (d.thumbnail || '').replace(/^http:\/\//, 'https://'),
    isbn: d.isbn || '',
  }));

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.json(books);
}
