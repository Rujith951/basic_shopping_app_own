import React from "react";
import Image from "next/image";
import MakeFavorite from "./MakeFavorite";
import AddItemsToCart from "./AddItemsToCart";
import { IoIosAdd } from "react-icons/io";
import { IoIosRemove } from "react-icons/io";
import Button from "./Button";
import { Product } from "@/types/Product";

const ProductCard: React.FC<{ product: Product; type?: string }> = ({
	product,
	type = "",
}) => {
	return (
		<div className="border border-gray-200 rounded-xl p-4 max-w-[400px] shadow-sm hover:shadow-md transition relative">
			<div className="absolute right-2 top-2">
				<MakeFavorite product={product} />
			</div>
			<div className="h-[200px] flex items-center justify-center">
				<Image
					src={product.image}
					alt={product.title}
					width={200}
					height={200}
					className="max-h-[180px] object-contain"
				/>
			</div>

			<div className="flex items-center gap-2 mt-2 text-sm text-yellow-500">
				⭐ {product.rating.rate}
			</div>

			<h3 className="font-semibold text-lg mt-2 line-clamp-1">
				{product.title}
			</h3>

			<p className="text-gray-500 text-sm">{product.category}</p>

			<p className="text-black font-bold mt-2">${product.price}</p>

			<p className="text-sm text-gray-600 line-clamp-2">
				{product.description}
			</p>
			<div className="mt-2">
				{!type ? (
					<AddItemsToCart product={product} />
				) : (
					<AddItemsToCart product={product} type={type} />
				)}
			</div>
		</div>
	);
};

export default ProductCard;
