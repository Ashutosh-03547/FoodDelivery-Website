import React from "react";
import { FiShoppingCart, FiZap } from "react-icons/fi";

const MenuCard = ({
    name,
    price,
    tag,
    image,
    isActive,
    onClick,
    onAddToCart,
    onBuyNow,
}) => {
    return (
        <div
            className={`group relative min-h-[360px] cursor-pointer rounded-2xl p-6 pb-24 text-white transition-colors duration-300 ${
                isActive ? "bg-orange-500" : "bg-[#1F1D2B]"
            }`}
            onClick={onClick}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onClick();
                }
            }}
        >
            <div className="relative mb-4">
                <img src={image} alt={name} className="mx-auto" />
                {tag && (
                    <span
                        className={`absolute -top-3.5 -left-4 rounded-md px-2 py-1 text-xs ${
                            isActive ? "bg-black" : "bg-orange-500"
                        }`}
                    >
                        {tag}
                    </span>
                )}
            </div>
            <h3 className="mb-2 text-xl font-semibold">
                {name}
            </h3>
            <p className="text-lg font-bold">
                {price}
            </p>
            <div
                className={`absolute bottom-6 left-6 right-6 grid transition-all duration-300 ${
                    isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="flex min-h-0 gap-2 overflow-hidden">
                    <button
                        type="button"
                        className="flex-1 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-orange-600 shadow-md transition-all duration-300 hover:bg-orange-50 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/70"
                        onClick={(event) => {
                            event.stopPropagation();
                            onAddToCart();
                        }}
                    >
                        <span className="flex items-center justify-center gap-1.5">
                            <FiShoppingCart aria-hidden="true" />
                            Add to Cart
                        </span>
                    </button>
                    <button
                        type="button"
                        className="flex-1 rounded-lg bg-black px-3 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:bg-gray-800 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-black/50"
                        onClick={(event) => {
                            event.stopPropagation();
                            onBuyNow();
                        }}
                    >
                        <span className="flex items-center justify-center gap-1.5">
                            <FiZap aria-hidden="true" />
                            Buy Now
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MenuCard;