"use client";
import BuyItems from "@/components/BuyItems";
import ProductList from "@/components/ProductList";
import { useAppContext } from "@/contexts/Appcontext";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

const Cart = () => {
	const { cart: data, setCart, setCartNotification } = useAppContext();
	const [orderPlaced, setOrderPlaced] = useState(false);
	const router = useRouter();

	const totalItems = data.length || 0;
	const totalAmount = Math.floor(
		data.reduce((sum, item) => sum + item.price * (item.quantity ?? 0), 0)
	);

	const handlePlaceOrder = () => {
		setOrderPlaced(true);
		setCart([]);
		setCartNotification(0);
	};

	const handleContinueShopping = () => {
		router.push("/");
	};

	return (
		<div className="container">
			<ProductList products={data} type="cartCard" />
			{!orderPlaced && totalItems > 0 && (
				<BuyItems
					totalItems={totalItems}
					totalAmount={totalAmount}
					onPlaceOrder={handlePlaceOrder}
				/>
			)}{" "}
			{orderPlaced && (
				<div className="w-full max-w-md mx-auto bg-green-50 shadow-md rounded-xl p-6 mt-6 text-center border border-green-300">
					<p className="text-xl font-bold text-green-600 mb-4">
						Your order has been placed successfully!
					</p>
					<Button title="Continue Shopping" onClick={handleContinueShopping} />
				</div>
			)}
		</div>
	);
};

export default Cart;
