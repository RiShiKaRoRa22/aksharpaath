import { NextResponse } from "next/server";

export function middleware(req) {
  const role = req.cookies.get("role")?.value; // get role from cookie
  const url = req.nextUrl.clone();

  // If someone tries to access /admin and isn't admin
  if (url.pathname.startsWith("/admin") && role !== "admin") {
    url.pathname = "/login"; // redirect to login
    return NextResponse.redirect(url);
  }

  // If authorized, let them continue
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"], // applies to all /admin routes
};
