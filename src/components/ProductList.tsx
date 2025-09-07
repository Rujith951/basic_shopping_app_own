"use client";
import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "@/contexts/Appcontext";

const ProductList = ({
	products,
	type = "",
}: {
	products: any[];
	type?: string;
}) => {
	const { search, tab } = useAppContext();

	const filtered = products.filter(p => {
		const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());

		const matchesTab =
			tab === 0 ||
			(tab === 1 && p.category.includes("men")) ||
			(tab === 2 && p.category.includes("women")) ||
			(tab === 3 && p.category.includes("jewel")) ||
			(tab === 4 && p.category.includes("elect"));

		return matchesSearch && matchesTab;
	});

	if (!filtered.length) {
		return (
			<div className="text-center py-10 text-gray-500">No items in cart</div>
		);
	}
	if (!products.length) {
		return (
			<div className="text-center py-10 text-gray-500">No items in cart</div>
		);
	}

	return (
		<div
			className="grid grid-cols-1 place-items-center sm:place-items-start 
        sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
        gap-5 xl:gap-x-7 xl:gap-y-10"
		>
			{filtered.map(item => (
				<ProductCard key={item.id} product={item} type={type} />
			))}
		</div>
	);
};

export default ProductList;
