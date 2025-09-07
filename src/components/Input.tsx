"use client";

import { useAppContext } from "@/contexts/Appcontext";
import React from "react";
import { BsSearch } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";

type InputProps = {
	placeholder: string;
};

const Input: React.FC<InputProps> = ({ placeholder = "" }) => {
	const { search, setSearch } = useAppContext();

	return (
		<div className="w-full sm:w-[300px] md:w-[70%] relative">
			<input
				className="border-gray-200 border p-2 px-2 rounded-lg w-full outline-none"
				placeholder={placeholder}
				value={search}
				type="text"
				onChange={e => setSearch(e.target.value)}
			/>
			{search ? (
				<div className="cursor-pointer" onClick={() => setSearch("")}>
					<RxCross2
						className="absolute right-0 top-0 mr-3 mt-3 text-gray-400"
						size={20}
					/>
				</div>
			) : (
				<BsSearch
					className="absolute right-0 top-0 mr-3 mt-3 text-gray-400"
					size={20}
				/>
			)}
		</div>
	);
};

export default Input;
