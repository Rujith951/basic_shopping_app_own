import { error } from "console";
import React from "react";
import ProductCard from "./ProductCard";
import ProductList from "./ProductList";

const getProducts = async () => {
	const res = await fetch("https://fakestoreapi.com/products");
	if (!res.ok) throw new Error("Failed to fetch");
	return res.json();
};

const NewProducts = async () => {
	const data = await getProducts();

	return (
		<main className="pb-5">
			<div className="container pt-16">
				<ProductList products={data} />
			</div>
		</main>
	);
};

export default NewProducts;
