"use client";
import React from "react";
import Link from "next/link";

const Logo = () => {
	return (
		<Link
			href="/"
			className="font-bold text-4xl text-center pb-4 sm:pb-0 text-blackish"
		>
			Logo
		</Link>
	);
};

export default Logo;
