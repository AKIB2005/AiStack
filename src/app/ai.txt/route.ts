/** Spawning ai.txt: opt every file type out of AI training. */
export function GET() {
  const body = `# AiStack ai.txt
# AI training, dataset building and bulk collection of this site are not permitted.
# See https://aistack-eight.vercel.app/terms
User-Agent: *
Disallow: /
Disallow: *.txt
Disallow: *.md
Disallow: *.json
Disallow: *.tsx
Disallow: *.ts
Disallow: *.html
Disallow: *.css
Disallow: *.png
Disallow: *.svg
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
