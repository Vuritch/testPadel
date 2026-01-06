import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Routes that require authentication
const protectedRoutes = ["/dashboard/admin", "/dashboard/manager", "/dashboard/player"]

// Public routes
const publicRoutes = ["/", "/auth/login", "/auth/register", "/courts", "/about", "/contact", "/pricing"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const user = request.cookies.get("mal3aby_user")?.value

  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route + "/"))

  // If trying to access protected route without auth, redirect to login
  if (isProtectedRoute && !user) {
    const loginUrl = new URL("/auth/login", request.url)
    loginUrl.searchParams.set("redirectTo", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // If trying to access auth pages while logged in, redirect to dashboard
  if ((pathname === "/auth/login" || pathname === "/auth/register") && user) {
    try {
      const userData = JSON.parse(user)
      const dashboardPath =
        userData.role === "admin"
          ? "/dashboard/admin"
          : userData.role === "manager"
            ? "/dashboard/manager"
            : "/dashboard/player"
      return NextResponse.redirect(new URL(dashboardPath, request.url))
    } catch {
      // Invalid user data, continue
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|placeholder.svg|.*\\.svg|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif).*)",
  ],
}
