"use client";
import React from "react";

interface NotificationProps {
	children: React.ReactNode;
	message?: number;
}

const NotificationWrapper: React.FC<NotificationProps> = ({
	children,
	message,
}) => {
	return (
		<div className="relative w-fit h-fit">
			{children}

			{message !== undefined && (
				<div className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md">
					{message}
				</div>
			)}
		</div>
	);
};

export default NotificationWrapper;
