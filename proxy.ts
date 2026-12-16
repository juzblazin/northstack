import { NextRequest, NextResponse } from 'next/server'

// Paths the proxy must not touch: API routes, build/platform assets, and any file path (contains a dot).
const SKIP = /^\/(api|_next|assets)(\/|$)|^\/[^/]+\.\w+$/
const EN_PREFIXED = /^\/en(\/|$)/
const FR = /^\/fr(\/|$)/

const APEX = 'northstacking.com'

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const url = req.nextUrl.clone()

  // Canonical origin: 301 http→https and any non-apex host (www, workers.dev) to
  // https://northstacking.com — folding the /en unprefix into the same hop when needed.
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (!local && (url.hostname !== APEX || url.protocol !== 'https:')) {
    url.hostname = APEX
    url.protocol = 'https:'
    url.port = ''
    if (EN_PREFIXED.test(pathname)) url.pathname = pathname.replace(/^\/en/, '') || '/'
    return NextResponse.redirect(url, 301)
  }

  if (SKIP.test(pathname) || FR.test(pathname)) return NextResponse.next()
  if (EN_PREFIXED.test(pathname)) {
    url.pathname = pathname.replace(/^\/en/, '') || '/'
    return NextResponse.redirect(url, 301)
  }
  url.pathname = `/en${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = { matcher: ['/((?!_next).*)'] }
