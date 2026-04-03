import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-10">
      
      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-red-500"
      >
        About Us
      </motion.h1>

      <p className="mt-6 max-w-xl text-center text-gray-300">
        LeanIn is a community that empowers individuals to grow, lead and innovate together.
      </p>

    </div>
  );
}