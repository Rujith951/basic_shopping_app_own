"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slide from "./Slide";

const slides = [
	"/menBanner.jpg",
	"/womenBanner.jpg",
	"/gadgetsBanner.jpg",
	"/jewelleryBanner.jpg",
];

const Hero = () => {
	var settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		pauseOnHover: false,
	};

	return (
		<main className="container pt-6 lg:pt-0">
			<Slider {...settings}>
				{slides.map((item, ind) => (
					<Slide key={ind} img={item} />
				))}
			</Slider>
		</main>
	);
};

export default Hero;
