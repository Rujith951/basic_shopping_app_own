// "use client";

// import { ReactNode, useEffect } from "react";
// import { useRouter } from "next/navigation";

// type ProtectedProps = {
// 	children: ReactNode;
// };

// export default function ProtectedRoute({ children }: ProtectedProps) {
// 	const router = useRouter();

// 	useEffect(() => {
// 		const user = localStorage.getItem("user");
// 		if (!user) {
// 			// If not logged in → redirect to login
// 			router.replace("/login");
// 		}
// 	}, [router]);

// 	return <>{children}</>;
// }
