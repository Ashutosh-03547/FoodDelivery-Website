import { FaShoppingCart, FaTimes } from "react-icons/fa";

const CartSidebar = ({ isOpen, cartItems, onClose, onRemoveItem }) => {
    const total = cartItems.reduce(
        (sum, item) => sum + Number(item.price.replace(/[^\d.]/g, "")) * item.quantity,
        0
    );

    return (
        <div
            className={`fixed inset-0 z-40 transition ${
                isOpen ? "visible bg-black/60" : "invisible bg-black/0"
            }`}
            aria-hidden={!isOpen}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <aside
                className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#1C1A27] text-white shadow-2xl transition-transform duration-300 ${
                    isOpen ? "translate-x-0" : "translate-x-full"
                }`}
                aria-label="Shopping cart"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-gray-700 px-6 py-5">
                    <h2 className="flex items-center gap-3 text-xl font-bold">
                        <FaShoppingCart className="text-orange-400" />
                        Your Cart
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full p-2 text-gray-400 transition hover:bg-gray-700 hover:text-white"
                        aria-label="Close shopping cart"
                    >
                        <FaTimes />
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                        <FaShoppingCart className="mb-5 text-6xl text-gray-600" />
                        <p className="text-lg font-medium text-gray-300">
                            There is nothing in the cart
                        </p>
                        <p className="mt-2 text-sm text-gray-500">
                            Add your favorite dishes to get started.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-4 rounded-xl bg-[#292735] p-3"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-16 w-16 rounded-lg object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-semibold">{item.name}</h3>
                                        <p className="mt-1 text-sm text-gray-400">
                                            {item.price} × {item.quantity}
                                        </p>
                                    </div>
                                    <p className="font-semibold text-orange-400">
                                        ₹{Number(item.price.replace(/[^\d.]/g, "")) * item.quantity}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => onRemoveItem(item.id)}
                                        className="rounded-full p-1 text-gray-400 transition hover:bg-red-500/20 hover:text-red-400"
                                        aria-label={`Remove ${item.name} from cart`}
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-700 px-6 py-5">
                            <div className="mb-4 flex items-center justify-between text-lg font-bold">
                                <span>Total</span>
                                <span className="text-orange-400">₹{total}</span>
                            </div>
                            <button
                                type="button"
                                className="w-full rounded-lg bg-orange-500 px-4 py-3 font-semibold transition hover:bg-orange-600"
                            >
                                Proceed to Payment
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
};

export default CartSidebar;
