"use client";
import { Product } from "@/types/Product";
import React, { createContext, useContext, useState } from "react";

interface AppContextType {
	cart: Product[];
	search: string;
	tab: number;
	favorites: Product[];
	cartNotification: number;
	favoriteNotification: number;
	setCart: React.Dispatch<React.SetStateAction<Product[]>>;
	setCartNotification: React.Dispatch<React.SetStateAction<number>>;
	addToCart: (product: Product) => void;
	setSearch: React.Dispatch<React.SetStateAction<string>>;
	setTab: React.Dispatch<React.SetStateAction<number>>;
	removeFromCart: (id: number) => void;
	toggleFavorite: (product: Product) => void;
	clearCartNotifications: () => void;
	clearFavoriteNotifications: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [cart, setCart] = useState<Product[]>([]);
	const [favorites, setFavorites] = useState<Product[]>([]);
	const [cartNotification, setCartNotification] = useState(0);
	const [favoriteNotification, setFavoriteNotification] = useState(0);
	const [search, setSearch] = useState("");
	const [tab, setTab] = useState(0);

	console.log(cart, "cart");

	const addToCart = (product: Product) => {
		setCart(prev => {
			const existing = prev.find(item => item.id === product.id);
			let newCart;

			if (existing) {
				newCart = prev.map(item =>
					item.id === product.id
						? { ...item, quantity: (item.quantity ?? 1) + 1 }
						: item
				);
			} else {
				newCart = [...prev, { ...product, quantity: 1 }];
			}

			setCartNotification(newCart.length);

			return newCart;
		});
	};

	const removeFromCart = (id: number) => {
		setCart(prev => {
			const existing = prev.find(item => item.id === id);
			if (!existing) return prev;

			let newCart;

			if ((existing.quantity ?? 1) > 1) {
				newCart = prev.map(item =>
					item.id === id
						? { ...item, quantity: (item.quantity ?? 1) - 1 }
						: item
				);
			} else {
				newCart = prev.filter(item => item.id !== id);
			}

			setCartNotification(newCart.length);

			return newCart;
		});
	};

	const toggleFavorite = (product: Product) => {
		setFavorites(prev => {
			const exists = prev.some(f => f.id === product.id);

			if (exists) {
				return prev.filter(f => f.id !== product.id);
			} else {
				return [...prev, product];
			}
		});

		setFavoriteNotification(prev => {
			const isAlreadyFavorite = favorites.some(f => f.id === product.id);
			return isAlreadyFavorite ? Math.max(prev - 1, 0) : prev + 1;
		});
	};

	const clearCartNotifications = () => setCartNotification(0);
	const clearFavoriteNotifications = () => setFavoriteNotification(0);

	return (
		<AppContext.Provider
			value={{
				cart,
				search,
				tab,
				favorites,
				cartNotification,
				favoriteNotification,
				setCart,
				addToCart,
				setSearch,
				setTab,
				setCartNotification,
				removeFromCart,
				toggleFavorite,
				clearCartNotifications,
				clearFavoriteNotifications,
			}}
		>
			{children}
		</AppContext.Provider>
	);
};

export const useAppContext = () => {
	const ctx = useContext(AppContext);
	if (!ctx)
		throw new Error("useAppContext must be used within AppContextProvider");
	return ctx;
};
