import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-black via-red-900 to-black text-white">
      
      <motion.h1
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-6xl font-bold text-center text-red-500"
      >
        LeanIn Club 🔥
      </motion.h1>

      <motion.p
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-lg text-gray-300"
      >
        Empower • Lead • Inspire
      </motion.p>

    </div>
  );
}