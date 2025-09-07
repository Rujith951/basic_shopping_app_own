"use client";
import React from "react";
import { useAppContext } from "@/contexts/Appcontext";
import { MdOutlineFavoriteBorder, MdOutlineFavorite } from "react-icons/md";
import { Product } from "@/types/Product";

interface MakeFavoriteProps {
	product: Product;
}

const MakeFavorite: React.FC<MakeFavoriteProps> = ({ product }) => {
	const { toggleFavorite, favorites } = useAppContext();

	const isFavorite = favorites.some(item => item.id === product.id);

	return (
		<div onClick={() => toggleFavorite(product)} className="cursor-pointer">
			{isFavorite ? (
				<MdOutlineFavorite size={18} className="text-accent" />
			) : (
				<MdOutlineFavoriteBorder size={18} fill="#ff8f9c" />
			)}
		</div>
	);
};

export default MakeFavorite;
