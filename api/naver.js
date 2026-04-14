export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { query, display = 10, sort = 'sim', blogId } = req.query;
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!query && !blogId) return res.status(400).json({ error: 'query 파라미터가 필요해' });

  const finalQuery = blogId ? `blogger:${blogId} ${query||''}`.trim() : query;

  const url = `https://openapi.naver.com/v1/search/blog.json?query=${encodeURIComponent(finalQuery)}&display=${display}&sort=${sort}`;

  const response = await fetch(url, {
    headers: {
      'X-Naver-Client-Id': clientId,
      'X-Naver-Client-Secret': clientSecret
    }
  });

  const data = await response.json();
  res.status(200).json(data);
}
