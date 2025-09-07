"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	useEffect(() => {
		const user = localStorage.getItem("user");
		if (user) {
			router.replace("/");
		}
	}, [router]);

	const handleLogin = (e: React.FormEvent) => {
		e.preventDefault();

		if (!username || !password) {
			alert("Please enter both username and password.");
			return;
		}

		setLoading(true);

		localStorage.setItem("user", JSON.stringify({ username }));
		setLoading(false);
		router.push("/");
	};

	return (
		<div className="flex items-center justify-center h-screen bg-gray-100">
			<div className="bg-white p-6 rounded-md shadow-md w-80">
				<h1 className="text-xl font-bold mb-4">Login</h1>
				<form onSubmit={handleLogin} className="flex flex-col gap-4">
					<input
						type="text"
						placeholder="Username"
						value={username}
						onChange={e => setUsername(e.target.value)}
						className="border p-2 rounded"
						required
					/>
					<input
						type="password"
						placeholder="Password"
						value={password}
						onChange={e => setPassword(e.target.value)}
						className="border p-2 rounded"
						required
					/>
					<button
						type="submit"
						disabled={loading}
						className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
					>
						{loading ? "Logging in..." : "Login"}
					</button>
				</form>
			</div>
		</div>
	);
}
