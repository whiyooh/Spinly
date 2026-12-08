// Vercel Function: returns the visitor's country (from Vercel's IP geolocation).
// Used by the site to show Portuguese to visitors in Brazil and English to everyone else.
export function GET(request: Request) {
  const country = request.headers.get('x-vercel-ip-country') || ''
  return new Response(JSON.stringify({ country }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
  })
}
