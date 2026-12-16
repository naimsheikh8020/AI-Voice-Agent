import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

interface WelcomeSectionProps {
  userName: string;
}

export default function WelcomeSection({
  userName,
}: WelcomeSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
    >
      <div>
        <p className="mb-2 text-xs font-medium text-pink-400">
          YOUR WORKSPACE
        </p>

        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl ">
          Welcome back, <span className="text-pink-400">{userName}</span>
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Here's what's happening with your AI assistant.
        </p>
      </div>

      <Link
        to="/dashboard/assistant"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-pink-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-pink-400"
      >
        <Plus size={16} />
        Manage assistant
      </Link>
    </motion.section>
  );
}