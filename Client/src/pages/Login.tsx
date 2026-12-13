
import { useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    User,
    Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";

type AuthMode = "login" | "register" | "forgot";

function GoogleIcon() {
    return (
        <svg
            viewBox="0 0 48 48"
            className="size-5 shrink-0"
            aria-hidden="true"
        >
            <path
                fill="#FFC107"
                d="M43.6 24.5c0-1.4-.1-2.9-.4-4.3H24v8.2h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.9 6-15.2Z"
            />
            <path
                fill="#FF3D00"
                d="M24 44c5.5 0 10.2-1.8 13.6-4.9l-6.7-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.7v5.3A20.5 20.5 0 0 0 24 44Z"
            />
            <path
                fill="#4CAF50"
                d="M12.6 27.5a12.2 12.2 0 0 1 0-7v-5.3H5.7a20.4 20.4 0 0 0 0 17.6l6.9-5.3Z"
            />
            <path
                fill="#1976D2"
                d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.9 29.5 4 24 4A20.5 20.5 0 0 0 5.7 15.2l6.9 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"
            />
        </svg>
    );
}

export default function Login() {
    const [mode, setMode] = useState<AuthMode>("login");
    const [showPassword, setShowPassword] = useState(false);

    const isLogin = mode === "login";
    const isRegister = mode === "register";
    const isForgot = mode === "forgot";

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Connect your Express authentication API here.
    };

    // Firebase Google Authentication
    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);

            const user = result.user;

            console.log("Google login successful:", user);

            console.log({
                name: user.displayName,
                email: user.email,
                photo: user.photoURL,
                uid: user.uid,
            });

        } catch (error) {
            console.error("Google login failed:", error);
        }
    };

    return (
        <div className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-black px-3 py-8 text-white sm:px-6 sm:py-12">

            {/* Background gradients */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 left-1/4 -z-10 size-72 rounded-full bg-pink-600/20 blur-[120px] sm:size-80 sm:blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 size-72 rounded-full bg-purple-600/10 blur-[120px] sm:size-80 sm:blur-[150px]"
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative my-auto w-full max-w-md"
            >

                {/* Logo */}
                <div className="mb-6 flex justify-center sm:mb-8">
                    <a href="/" className="flex items-center gap-2 text-2xl font-semibold">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pink-600">
                            <Sparkles className="size-6 text-white" />
                        </div>

                        <span>
                            Your<span className="text-pink-500">Brand</span>
                        </span>
                    </a>
                </div>

                {/* Auth Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-2xl shadow-pink-950/10 backdrop-blur-xl sm:p-8">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={mode}
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -15 }}
                            transition={{ duration: 0.2 }}
                        >

                            {/* Heading */}
                            <div className="mb-7 text-center sm:mb-8">

                                {isForgot && (
                                    <button
                                        type="button"
                                        onClick={() => setMode("login")}
                                        className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                                    >
                                        <ArrowLeft size={16} />
                                        Back to login
                                    </button>
                                )}

                                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                    {isLogin && "Welcome back"}
                                    {isRegister && "Create an account"}
                                    {isForgot && "Forgot password?"}
                                </h1>

                                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                                    {isLogin && "Enter your details to access your account."}
                                    {isRegister && "Start your journey with us today."}
                                    {isForgot && "Enter your email and we'll send you a reset link."}
                                </p>
                            </div>

                            {/* Google Login */}
                            {!isForgot && (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleGoogleLogin}
                                        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 py-3 transition duration-300 hover:border-pink-500 hover:bg-slate-900 active:scale-[0.98]"
                                    >
                                        <GoogleIcon />

                                        <span className="text-sm font-medium">
                                            Continue with Google
                                        </span>
                                    </button>

                                    <div className="my-6 flex items-center gap-3 sm:gap-4">
                                        <div className="h-px flex-1 bg-slate-800" />

                                        <span className="shrink-0 text-[10px] text-slate-500 sm:text-xs">
                                            OR CONTINUE WITH EMAIL
                                        </span>

                                        <div className="h-px flex-1 bg-slate-800" />
                                    </div>
                                </>
                            )}

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                                {/* Name */}
                                {isRegister && (
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="mb-2 block text-sm font-medium"
                                        >
                                            Full name
                                        </label>

                                        <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
                                            <User size={18} className="shrink-0 text-slate-500" />

                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="John Doe"
                                                autoComplete="name"
                                                required
                                                className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Email address
                                    </label>

                                    <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
                                        <Mail size={18} className="shrink-0 text-slate-500" />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                {!isForgot && (
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <label
                                                htmlFor="password"
                                                className="text-sm font-medium"
                                            >
                                                Password
                                            </label>

                                            {isLogin && (
                                                <button
                                                    type="button"
                                                    onClick={() => setMode("forgot")}
                                                    className="text-xs text-pink-500 transition hover:text-pink-400"
                                                >
                                                    Forgot password?
                                                </button>
                                            )}
                                        </div>

                                        <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
                                            <LockKeyhole size={18} className="shrink-0 text-slate-500" />

                                            <input
                                                id="password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Enter your password"
                                                autoComplete={isRegister ? "new-password" : "current-password"}
                                                minLength={8}
                                                required
                                                className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="shrink-0 text-slate-500 transition hover:text-white"
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 py-3 font-medium text-white shadow-lg shadow-pink-950/30 transition duration-300 hover:bg-pink-700 active:scale-[0.98]"
                                >
                                    {isLogin && "Sign in"}
                                    {isRegister && "Create account"}
                                    {isForgot && "Send reset link"}

                                    <ArrowRight size={18} />
                                </button>
                            </form>

                            {/* Switch mode */}
                            {!isForgot && (
                                <p className="mt-6 text-center text-sm text-slate-400 sm:mt-7">
                                    {isLogin
                                        ? "Don't have an account?"
                                        : "Already have an account?"}

                                    <button
                                        type="button"
                                        onClick={() => setMode(isLogin ? "register" : "login")}
                                        className="ml-1 font-medium text-pink-500 transition hover:text-pink-400"
                                    >
                                        {isLogin ? "Sign up" : "Sign in"}
                                    </button>
                                </p>
                            )}

                            {isForgot && (
                                <p className="mt-6 text-center text-sm text-slate-400 sm:mt-7">
                                    Remember your password?

                                    <button
                                        type="button"
                                        onClick={() => setMode("login")}
                                        className="ml-1 font-medium text-pink-500 hover:text-pink-400"
                                    >
                                        Sign in
                                    </button>
                                </p>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <p className="mt-6 px-2 text-center text-xs leading-relaxed text-slate-600 sm:mt-7">
                    By continuing, you agree to our{" "}
                    <a href="/terms" className="text-slate-400 hover:text-pink-500">
                        Terms
                    </a>
                    {" "}and{" "}
                    <a href="/privacy" className="text-slate-400 hover:text-pink-500">
                        Privacy Policy
                    </a>.
                </p>

            </motion.div>
        </div>
    );
}
