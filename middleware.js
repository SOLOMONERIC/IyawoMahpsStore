import { NextResponse } from "next/server";

const csp = [
  "default-src 'self'",
  "script-src 'self' https://js.paystack.co",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.unsplash.com https://plus.unsplash.com",
  "font-src 'self'",
  "connect-src 'self' https://api.paystack.co",
  "frame-ancestors 'none'",
].join("; ");

export function middleware(request) {
  const response = NextResponse.next();

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "geolocation=(), microphone=(), camera=()",
  );
  response.headers.set("X-XSS-Protection", "0");
  response.headers.set("Content-Security-Policy", csp);

  return response;
}

export const config = {
  matcher: "/(.*)",
};
