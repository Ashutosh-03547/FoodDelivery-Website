import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineRestaurant } from "react-icons/md";
import ThemeToggle from "./ThemeToggle";
import AuthModal from "./AuthModal";

const Navbar = ({ cartItemsCount, onCartClick }) => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    return (
        <>
            <header className="bg-white dark:bg-[#1C1A27] text-black dark:text-white py-4 px-5 lg:px-14 flex items-center justify-between transition-colors duration-300">
            {/* Logo */}
            <div className="flex items-center gap-1.5 text-2xl font-bold text-orange-500">
                <MdOutlineRestaurant />
                <span>Dinnio</span>
            </div>
            <nav className="hidden md:flex space-x-8 font-medium">
                <a href="#home" className="hover:text-orange-400 transition">
                    Home
                </a>
                <a href="#service" className="hover:text-orange-400 transition">
                    Service
                </a>
                <a href="#restaurants" className="hover:text-orange-400 transition">
                    Restaurants
                </a>
                <a href="#foods" className="hover:text-orange-400 transition">
                    Foods
                </a>
                <a href="#offers" className="hover:text-orange-400 transition">
                    Offers
                </a>
                
            </nav>

            <div className="flex items-center space-x-4">
                <ThemeToggle />
                <button
                    type="button"
                    onClick={onCartClick}
                    className="relative flex text-orange-400 transition hover:text-orange-300"
                    aria-label={`Open shopping cart${cartItemsCount ? ` with ${cartItemsCount} items` : ""}`}
                >
                    <FaShoppingCart />
                    {cartItemsCount > 0 && (
                        <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs text-white">
                            {cartItemsCount}
                        </span>
                    )}
                </button>
                <button
                    type="button"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="bg-orange-500 hover:bg-orange-600 transition text-white py-2 px-4 rounded-full text-sm font-medium"
                >
                    Register Now
                </button>
                </div>
            </header>
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </>
    );
};

export default Navbar;
