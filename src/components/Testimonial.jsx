import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import img from "../assets/img/review.jpg";
import avatar1 from "../assets/img/review1.jpg";
import avatar2 from "../assets/img/review2.jpg";
import avatar3 from "../assets/img/review3.jpg";
import { FaStar, FaRegStar } from "react-icons/fa";

const testimonials = [
    {
        id: 1,
        name: "Guy Hawkins",
        text: "Foody is the best. Besides the many and delicious meals, it always delivers super fast and always fresh. I love it!",
        rating: 5,
        avatar: avatar1,
    },
    {
        id: 2,
        name: "Jane Doe",
        text: "The meals are absolutely delicious and always arrive hot and on time. Highly recommend Foody!",
        rating: 4,
        avatar: avatar2,
    },
    {
        id: 3,
        name: "Mark Smith",
        text: "Great service, fantastic food. Love the design and ease of the app too!",
        rating: 5,
        avatar: avatar3,
    },
];

const Testimonial = () => {
    const autoplay = Autoplay({ delay: 4000, stopOnInteraction: false });
    const [emblaRef] = useEmblaCarousel({ loop: true }, [autoplay]);

    const onMouseEnter = useCallback(() => autoplay.stop(), [autoplay]);
    const onMouseLeave = useCallback(() => autoplay.play(), [autoplay]);

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-14 bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Left Image */}
                <div className="flex justify-center">
                    <img
                        src={img}
                        alt="Delivery Guy"
                        className="w-3/4 sm:w-2/3 md:w-full max-w-sm rounded-2xl"
                    />
                </div>

                {/* Right Testimonial Slider */}
                <div className="text-center md:text-start">
                    <h2 className="text-orange-500 font-medium uppercase mb-2 text-sm sm:text-base pl-3">
                        Our Reviews
                    </h2>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 pl-3">
                        What They Say?
                    </h3>

                    <div
                        className="overflow-hidden"
                        ref={emblaRef}
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                    >
                        <div className="flex">
                            {testimonials.map((review) => (
                                <div key={review.id} className="flex-[0_0_100%] px-2 sm:px-3">
                                    <div className="bg-gray-100 dark:bg-[#1F1D2B] p-5 sm:p-6 rounded-xl shadow-md">
                                        <p className="mb-4 italic text-base sm:text-lg">"{review.text}"</p>
                                        <div className="flex items-center gap-4">
                                            <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                                            <div>
                                                <h4 className="font-semibold">{review.name}</h4>
                                                <div className="flex text-yellow-400 text-sm">
                                                    {[...Array(5)].map((_, i) =>
                                                        i < review.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;