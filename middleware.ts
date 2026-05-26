import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const SESSION_MAX_MS = 24 * 60 * 60 * 1000;

export async function middleware(request: NextRequest) {
  const response = await updateSession(request);

  const loginAt = request.cookies.get("vault_login_at")?.value;
  if (loginAt) {
    const age = Date.now() - Number(loginAt);
    if (Number.isFinite(age) && age > SESSION_MAX_MS) {
      response.cookies.delete("sb-access-token");
      response.cookies.delete("sb-refresh-token");
      response.cookies.delete("vault_login_at");
      if (request.nextUrl.pathname.startsWith("/apps") || request.nextUrl.pathname.startsWith("/admin")) {
        return NextResponse.redirect(new URL("/", request.url));
      }
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
