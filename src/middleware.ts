import { NextRequest, NextResponse } from 'next/server'

const allowedOrigins = [
  'https://shak-tech.com',
  'https://www.shak-tech.com',
  ...(process.env.NODE_ENV === 'development' ? ['http://localhost:3000'] : []),
]

const botPatterns = [
  'bot', 'crawler', 'spider', 'scraper', 'curl', 'wget', 'python-requests',
  'postman', 'insomnia', 'httpie', 'java', 'php', 'ruby', 'go-http-client',
]

export function middleware(request: NextRequest) {
  const userAgent = (request.headers.get('user-agent') || '').toLowerCase()
  if (botPatterns.some((pattern) => userAgent.includes(pattern))) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const response = NextResponse.next()
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, nosnippet, noarchive')

  const origin = request.headers.get('origin')
  if (origin && allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin)
  }
  response.headers.set('Access-Control-Allow-Methods', 'POST,OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type')
  response.headers.set('Access-Control-Max-Age', '86400')

  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 200, headers: response.headers })
  }

  return response
}

// API routes only. Pages are static, so running this on them bought nothing
// and cost a function invocation per page view.
export const config = {
  matcher: ['/api/:path*'],
}
