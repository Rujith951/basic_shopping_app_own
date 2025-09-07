import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const isAuthenticated = request.cookies.has("auth-token");
	const { pathname } = request.nextUrl;

	if (pathname === "/login" && isAuthenticated) {
		return NextResponse.redirect(new URL("/", request.url));
	}

	if (
		(pathname === "/" ||
			pathname.startsWith("/cart") ||
			pathname.startsWith("/favourite")) &&
		!isAuthenticated
	) {
		const loginUrl = new URL("/login", request.url);
		loginUrl.searchParams.set("from", pathname);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
