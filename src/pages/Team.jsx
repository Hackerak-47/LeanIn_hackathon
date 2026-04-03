import { motion } from "framer-motion";

const members = [
  { name: "Aastha", role: "President" },
  { name: "Rahul", role: "Developer" },
];

export default function Team() {
  return (
    <div className="min-h-screen p-10">
      
      <h1 className="text-4xl font-bold text-red-500 mb-8">Our Team</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {members.map((m, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20"
          >
            <h2 className="text-lg font-bold">{m.name}</h2>
            <p className="text-gray-400">{m.role}</p>
          </motion.div>
        ))}
      </div>

    </div>
  );
}