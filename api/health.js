export default function handler(_req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).json({
    status: 'ok',
    service: 'shafin-portfolio-api',
    runtime: 'vercel-serverless',
  });
}
