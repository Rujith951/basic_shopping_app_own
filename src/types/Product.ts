export interface Rating {
	rate: number;
}

export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
	rating: Rating;
	quantity?: number;
}
