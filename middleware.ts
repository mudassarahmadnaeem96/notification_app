import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication
const protectedRoutes = [
  "/super-admin",
  "/dashboard",
];

// Routes that are public
const publicRoutes = [
  "/",
  "/login",
  "/api/auth/login",
  "/api/auth/logout",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if it's a dynamic institution login page
  const institutionLoginMatch = pathname.match(/^\/([^/]+)\/login$/);
  if (institutionLoginMatch) {
    // Allow institution login pages
    return NextResponse.next();
  }

  // Check if it's a protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Check if it's a public route
  const isPublicRoute = publicRoutes.some((route) =>
    pathname === route || pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    // Get the auth token from cookie
    const token = request.cookies.get("auth-token")?.value;

    if (!token) {
      // Not authenticated, redirect to login
      if (pathname.startsWith("/super-admin")) {
        return NextResponse.redirect(new URL("/login", request.url));
      }
      // For institution routes, try to determine the institution slug
      const match = pathname.match(/^\/([^/]+)\/dashboard/);
      if (match) {
        return NextResponse.redirect(
          new URL(`/${match[1]}/login`, request.url)
        );
      }
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Verify the token - basic check for now (format: base64.payload.signature)
    const parts = token.split(".");
    if (parts.length !== 3) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const payload = JSON.parse(Buffer.from(parts[1], "base64").toString());
      // Add user info to headers for API routes
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-user-id", payload.userId);
      requestHeaders.set("x-user-role", payload.role);
      requestHeaders.set("x-institution-id", payload.institutionId);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};