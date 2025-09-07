"use client";
import React from "react";

interface ButtonProps {
	title?: string;
	onClick?: () => void;
	children?: React.ReactNode;
	disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
	title,
	onClick,
	children,
	disabled = false,
}) => {
	return (
		<button
			disabled={disabled}
			onClick={onClick}
			className=" w-full bg-yellow-400 text-black font-bold px-4 py-2 rounded flex justify-center items-center"
		>
			{title ? title : children}
		</button>
	);
};

export default Button;
