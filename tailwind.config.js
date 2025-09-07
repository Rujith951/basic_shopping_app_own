/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
	theme: {
		extend: {
			container: {
				center: true,
				padding: "15px",
			},
			colors: {
				accent: "#ff8f9c",
				blackish: "#1b1b1b",
			},
		},
	},
	plugins: [],
};
