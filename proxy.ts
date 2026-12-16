import { NextRequest, NextResponse } from 'next/server'

const SKIP = /^\/(_next|api|assets|favicon\.ico|sitemap\.xml|robots\.txt|llms.*\.txt|.*\.\w+)$/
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
