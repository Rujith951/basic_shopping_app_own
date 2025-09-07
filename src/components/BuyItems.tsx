import React from "react";
import Button from "./Button";

type BuyItemsProps = {
	totalItems: number;
	totalAmount: number;
	onPlaceOrder: () => void;
};

const BuyItems = ({ totalItems, totalAmount, onPlaceOrder }: BuyItemsProps) => {
	console.log(totalAmount, totalItems, "ddkddkdkdk");

	return (
		<div className="w-full bg-white shadow-md rounded-xl  text-center border border-gray-200">
			<div className="container flex justify-between items-center p-2">
				<div>
					<p className="text-lg font-semibold mb-2">
						Total Items: <span className="font-bold">{totalItems}</span>
					</p>
					<p className="text-lg font-semibold">
						Total Amount:{" "}
						<span className="text-green-600 font-bold">₹{totalAmount}</span>
					</p>
				</div>

				<div className="max-w-48">
					<Button
						title="Place Order"
						onClick={onPlaceOrder}
						disabled={!totalItems}
					/>
				</div>
			</div>
		</div>
	);
};

export default BuyItems;
