"use client";
import ProductList from "@/components/ProductList";
import { useAppContext } from "@/contexts/Appcontext";
import React from "react";

const Favourite = () => {
	const { favorites: data } = useAppContext();

	return <ProductList products={data} />;
};

export default Favourite;
