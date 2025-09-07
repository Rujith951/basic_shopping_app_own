"use client";

import { BiUser } from "react-icons/bi";
import { useRouter } from "next/navigation";
import { LuLogOut } from "react-icons/lu";

export default function UserDropdown() {
	const router = useRouter();

	const handleLogout = () => {
		localStorage.removeItem("user");
		router.replace("/login");
	};

	return (
		<div className="relative group cursor-pointer z-10">
			<div className="flex items-center gap-2">
				<BiUser size={24} />
			</div>

			<div className="absolute z-2  bg-white shadow-md rounded-md border opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
				<button
					onClick={handleLogout}
					className="w-full text-left px-2 py-1 hover:bg-gray-100"
				>
					<LuLogOut size={18} />
				</button>
			</div>
		</div>
	);
}
