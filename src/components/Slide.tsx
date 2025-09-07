import React from "react";
import Image from "next/image";

interface propsTypes {
	img: string;
}

const Slide: React.FC<propsTypes> = ({ img }) => {
	return (
		<main className="outline-none border-none relative">
			<Image
				className="w-full h-[300px] md:h-[350px] rounded-xl object-cover object-center"
				src={img}
				alt="banner"
				width={2000}
				height={800}
			/>
		</main>
	);
};

export default Slide;
