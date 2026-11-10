import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

const PurchaseModal = ({ item, onClose }) => {
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [onClose]);

    if (!item) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8"
            role="presentation"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                className="relative w-full max-w-md rounded-2xl bg-[#1C1A27] p-6 text-white shadow-2xl sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-labelledby="purchase-modal-title"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-gray-700 hover:text-white"
                    aria-label="Close purchase window"
                >
                    <FaTimes />
                </button>

                <h2 id="purchase-modal-title" className="pr-8 text-2xl font-bold">
                    Complete your purchase
                </h2>
                <div className="mt-6 flex items-center gap-4 rounded-xl bg-[#292735] p-3">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-lg object-cover"
                    />
                    <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="mt-1 text-lg font-bold text-orange-400">
                            {item.price}
                        </p>
                    </div>
                </div>

                <form
                    className="mt-6 space-y-4"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <div>
                        <label htmlFor="purchase-address" className="mb-1 block text-sm font-medium">
                            Delivery Address
                        </label>
                        <textarea
                            id="purchase-address"
                            name="address"
                            required
                            rows="3"
                            className="w-full resize-none rounded-lg border border-gray-600 bg-[#292735] px-4 py-3 text-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-orange-500 px-4 py-3 font-semibold transition hover:bg-orange-600 active:scale-95"
                    >
                        Proceed to Payment
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PurchaseModal;
