import React from "react";

import { BiUser } from "react-icons/bi";

import ShowNotification from "./ShowNotification";
import Input from "./Input";
import Navbar from "./Navbar";
import Logo from "./Logo";
import Button from "./Button";
import UserDropdown from "./UserDropdown";

const HeaderMain = () => {
	return (
		<header className="py-6">
			<div className="container sm:hidden justify-between items-center mb-6">
				<div className="flex justify-between items-center sm:hidden">
					<Logo />
					<div className="flex order-1 flex-nowrap lg:flex gap-4 text-gray-500 text-[30px]">
						<UserDropdown />
						<ShowNotification />
					</div>
				</div>
				<Input placeholder="Enter any product name..." />
			</div>
			<div className="container hidden sm:flex justify-between items-center mb-6">
				<Logo />
				<Input placeholder="Enter any product name..." />
				<div className="flex order-1 flex-nowrap lg:flex gap-4 text-gray-500 text-[30px]">
					<UserDropdown />
					<ShowNotification />
				</div>
			</div>
			<Navbar />
		</header>
	);
};

export default HeaderMain;
