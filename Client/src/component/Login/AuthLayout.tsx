import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-black px-3 py-8 text-white sm:px-6 sm:py-12">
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
        <div className="mb-6 flex justify-center sm:mb-8">
          <Link to="/" className="flex items-center gap-2 text-2xl font-semibold">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pink-600">
              <Sparkles className="size-6 text-white" />
            </span>
            <span>
              Your<span className="text-pink-500">Brand</span>
            </span>
          </Link>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-2xl shadow-pink-950/10 backdrop-blur-xl sm:p-8">
          {children}
        </div>
        <footer className="mt-6 px-2 text-center text-xs leading-relaxed text-slate-600 sm:mt-7">
          By continuing, you agree to our{" "}
          <Link to="/terms" className="text-slate-400 hover:text-pink-500">
            Terms
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-slate-400 hover:text-pink-500">
            Privacy Policy
          </Link>
          .
        </footer>
      </motion.div>
    </div>
  );
}
