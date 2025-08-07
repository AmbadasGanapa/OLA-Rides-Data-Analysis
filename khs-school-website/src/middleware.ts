import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/auth'

export function middleware(request: NextRequest) {
  // Check if the request is for a dashboard route
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('token')?.value

    if (!token) {
      // Redirect to login if no token
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Verify the token
    const user = verifyToken(token)
    if (!user) {
      // Redirect to login if token is invalid
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Check role-based access
    const pathname = request.nextUrl.pathname
    
    if (pathname.startsWith('/dashboard/student') && user.role !== 'STUDENT') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    
    if (pathname.startsWith('/dashboard/teacher') && user.role !== 'TEACHER') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    
    if (pathname.startsWith('/dashboard/admin') && user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*']
}