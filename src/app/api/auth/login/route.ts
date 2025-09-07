import { NextResponse } from "next/server";

export async function POST(request: Request) {
	try {
		const { username, password } = await request.json();

		if (username === "test" && password === "12345") {
			const response = NextResponse.json({ message: "Login successful" });

			response.cookies.set("auth-token", "mysecretkey", {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				maxAge: 60 * 60 * 24,
				path: "/",
			});

			response.cookies.set("username", username, {
				maxAge: 60 * 60 * 24,
				path: "/",
			});

			return response;
		}

		return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
	} catch (error) {
		return NextResponse.json({ error: "Login failed" }, { status: 500 });
	}
}
