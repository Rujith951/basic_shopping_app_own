"use client";
import { useAppContext } from "@/contexts/Appcontext";
import React, { useState, useRef, useEffect } from "react";

const links = [
	{ name: "All" },
	{ name: "Men's" },
	{ name: "Women's" },
	{ name: "Jewelry" },
	{ name: "Electronic" },
];

const Navbar = () => {
	const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
	const linksRef = useRef<(HTMLLIElement | null)[]>([]);

	const { tab, setTab } = useAppContext();

	useEffect(() => {
		if (linksRef.current[tab]) {
			const el = linksRef.current[tab]!;
			setUnderlineStyle({
				left: el.offsetLeft,
				width: el.offsetWidth,
			});
		}
	}, [tab]);

	return (
		<nav className="border-t border-gray-200  lg:block">
			<div className="container">
				<ul className="flex w-fit gap-5 sm:gap-10 mx-auto font-normal sm:font-medium pt-4 text-blackish relative">
					{links.map((link, index) => (
						<li
							key={index}
							ref={el => {
								linksRef.current[index] = el;
							}}
							onClick={() => setTab(index)}
							className={`cursor-pointer pb-1 ${
								tab === index ? "text-accent" : "text-blackish"
							}`}
						>
							{link.name}
						</li>
					))}

					<span
						className="absolute bottom-0 h-[2px] bg-accent transition-all duration-300"
						style={{
							left: underlineStyle.left,
							width: underlineStyle.width,
						}}
					/>
				</ul>
			</div>
		</nav>
	);
};

export default Navbar;
