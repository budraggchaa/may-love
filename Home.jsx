// src/pages/Home.jsx
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import chapters from "../data/chapters";
import { motion } from "framer-motion";
import BackgroundFX from "../components/BackgroundFX";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center p-6">
      {/* animated ambient background */}
      <BackgroundFX />

      {/* theme toggle */}
      <ThemeToggle />

      {/* hero section */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-3xl text-center"
      >
        <h1 className="text-6xl md:text-7xl font-serif tracking-tight">May Love</h1>
        <p className="mt-4 text-lg opacity-80">
         For Khulan, the girl who was beautiful and charming in every way.
        </p >

        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            to={`/read/${chapters[0].slug}`}
            className="rounded-md border px-6 py-3 text-sm md:text-base transition
                       shadow-sm bg-white/70 dark:bg-black/40 backdrop-blur hover:translate-y-0.5"
          >
            Start Reading
          </Link>
          <Link
            to={`/read/${chapters[0].slug}`}
            className="text-sm underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            {chapters[0].title}
          </Link>
        </div>
      </motion.div>
    </main>
  );
}