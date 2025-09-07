"use client";

import { BiUser } from "react-icons/bi";
import { useRouter } from "next/navigation";
import { LuLogOut } from "react-icons/lu";

export default function UserDropdown() {
	const router = useRouter();

	const handleLogout = async () => {
		try {
			const response = await fetch("/api/auth/logout", {
				method: "POST",
			});

			if (response.ok) {
				router.push("/login");
				router.refresh();
			} else {
				console.error("Logout failed");
			}
		} catch (error) {
			console.error("Logout error:", error);
		} finally {
		}
	};

	return (
		<div className="relative group cursor-pointer z-10">
			<div className="flex items-center gap-2">
				<BiUser size={24} />
			</div>

			<div className="absolute right-0 z-10 bg-white shadow-md rounded-md border opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
				<button
					onClick={handleLogout}
					className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
				>
					<>
						<LuLogOut size={16} />
					</>
				</button>
			</div>
		</div>
	);
}
