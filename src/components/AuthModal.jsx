import { useEffect, useState } from "react";

const AuthModal = ({ isOpen, onClose }) => {
    const [activeView, setActiveView] = useState("register");

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    const isRegisterView = activeView === "register";

    const handleSubmit = (event) => {
        event.preventDefault();
    };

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
                aria-labelledby="auth-modal-title"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-4 top-3 text-2xl leading-none text-gray-400 transition hover:text-white"
                    aria-label="Close authentication dialog"
                >
                    &times;
                </button>

                <h2 id="auth-modal-title" className="pr-8 text-2xl font-bold">
                    {isRegisterView ? "Create your account" : "Welcome back"}
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                    {isRegisterView
                        ? "Register to order your favorite food faster."
                        : "Login to continue ordering delicious food."}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {isRegisterView && (
                        <div>
                            <label htmlFor="auth-name" className="mb-1 block text-sm font-medium">
                                Name
                            </label>
                            <input
                                id="auth-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                className="w-full rounded-lg border border-gray-600 bg-[#292735] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                            />
                        </div>
                    )}

                    <div>
                        <label htmlFor="auth-email" className="mb-1 block text-sm font-medium">
                            Email
                        </label>
                        <input
                            id="auth-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="w-full rounded-lg border border-gray-600 bg-[#292735] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                        />
                    </div>

                    <div>
                        <label htmlFor="auth-phone" className="mb-1 block text-sm font-medium">
                            Phone Number
                        </label>
                        <input
                            id="auth-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            className="w-full rounded-lg border border-gray-600 bg-[#292735] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-[#1C1A27]"
                    >
                        {isRegisterView ? "Register" : "Login"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-400">
                    {isRegisterView ? "Already have an account?" : "New here?"}{" "}
                    <button
                        type="button"
                        onClick={() => setActiveView(isRegisterView ? "login" : "register")}
                        className="font-semibold text-orange-400 transition hover:text-orange-300"
                    >
                        {isRegisterView ? "Login" : "Register"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
