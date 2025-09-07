"use client";
import React from "react";
import Button from "./Button";
import { useAppContext } from "@/contexts/Appcontext";
import { Product } from "@/types/Product";
import { IoIosAdd, IoIosRemove } from "react-icons/io";

interface AddItemsToCartProps {
	product: Product;
	type?: string;
}

const AddItemsToCart: React.FC<AddItemsToCartProps> = ({
	product,
	type = "",
}) => {
	const { cart, addToCart, removeFromCart } = useAppContext();

	const isInCart = cart.some(item => item.id === product.id);
	const cartItem = cart.find(item => item.id === product.id);
	const quantity = cartItem?.quantity ?? 0;

	return (
		<>
			{!type ? (
				<Button
					onClick={() => {
						if (!isInCart) {
							addToCart(product);
						}
					}}
				>
					{isInCart ? "In Cart" : "Add to Cart"}
				</Button>
			) : (
				<div className="flex justify-between items-center w-full gap-2">
					<div className="w-[38%]">
						<Button onClick={() => removeFromCart(product.id)}>
							<IoIosRemove size={20} />
						</Button>
					</div>
					<p className="font-bold">{quantity}</p>
					<div className="w-[38%]">
						<Button onClick={() => addToCart(product)}>
							<IoIosAdd size={20} />
						</Button>
					</div>
				</div>
			)}
		</>
	);
};

export default AddItemsToCart;
