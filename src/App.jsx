import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Menu from "./components/Menu";
import Testimonial from "./components/Testimonial";
import GetApp from "./components/GetApp";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartSidebar from "./components/CartSidebar";
import PurchaseModal from "./components/PurchaseModal";

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [currentPurchaseItem, setCurrentPurchaseItem] = useState(null);
  const [isCartNotificationVisible, setIsCartNotificationVisible] = useState(false);

  useEffect(() => {
    if (!isCartNotificationVisible) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      setIsCartNotificationVisible(false);
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, [isCartNotificationVisible]);

  const addToCart = (dish) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === dish.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { ...dish, quantity: 1 }];
    });
    setIsCartNotificationVisible(true);
  };

  const removeFromCart = (itemId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId)
    );
  };

  return (
    <>
      <Navbar
        cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Hero />
      <Process />
      <Menu
        onAddToCart={addToCart}
        onBuyNow={(dish) => setCurrentPurchaseItem(dish)}
      />
      <GetApp />
      <Testimonial />
      <Newsletter />
      <Footer />
      <CartSidebar
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={removeFromCart}
      />
      <PurchaseModal
        item={currentPurchaseItem}
        onClose={() => setCurrentPurchaseItem(null)}
      />
      {isCartNotificationVisible && (
        <div
          className="fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm animate-[toast-in_300ms_ease-out] rounded-2xl bg-white p-5 text-gray-900 shadow-xl ring-1 ring-black/5 dark:bg-[#1C1A27] dark:text-white"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <FaCheckCircle
              className="mt-0.5 shrink-0 text-xl text-green-500"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Your order has been added to the cart.
              </p>
              <button
                type="button"
                onClick={() => setIsCartNotificationVisible(false)}
                className="mt-3 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                Continue your food search
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;