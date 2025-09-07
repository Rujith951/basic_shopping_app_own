"use client";
import React from "react";
import { FiHeart } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi";
import NotificationWrapper from "./NotificationWrapper";
import { useAppContext } from "@/contexts/Appcontext";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ShowNotification = () => {
	const { cartNotification, favoriteNotification } = useAppContext();
	const pathname = usePathname();

	const isCart = pathname === "/cart";
	const isFavorite = pathname === "/favourite";

	return (
		<div className="flex gap-4 items-center">
			<Link href={"/favourite"}>
				<NotificationWrapper message={favoriteNotification}>
					<FiHeart
						className="text-xl cursor-pointer"
						color={isFavorite ? "#f00" : ""}
					/>
				</NotificationWrapper>
			</Link>

			<Link href={"/cart"}>
				<NotificationWrapper message={cartNotification}>
					<HiOutlineShoppingBag
						className="text-xl cursor-pointer"
						color={isCart ? "#f00" : ""}
					/>
				</NotificationWrapper>
			</Link>
		</div>
	);
};

export default ShowNotification;
