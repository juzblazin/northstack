import { NextRequest, NextResponse } from 'next/server'

// Paths the proxy must not touch: API routes, build/platform assets, and any file path (contains a dot).
const SKIP = /^\/(api|_next|assets)(\/|$)|^\/[^/]+\.\w+$/
const EN_PREFIXED = /^\/en(\/|$)/
const FR = /^\/fr(\/|$)/

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (SKIP.test(pathname) || FR.test(pathname)) return NextResponse.next()
  const url = req.nextUrl.clone()
  if (EN_PREFIXED.test(pathname)) {
    url.pathname = pathname.replace(/^\/en/, '') || '/'
    return NextResponse.redirect(url, 301)
  }
  url.pathname = `/en${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = { matcher: ['/((?!_next).*)'] }
