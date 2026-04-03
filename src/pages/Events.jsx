import { useState } from "react";
import { motion } from "framer-motion";

const eventsData = [
  { id: 1, title: "Hackathon", date: "2026-04-10", desc: "24hr coding event" },
  { id: 2, title: "Workshop", date: "2026-03-01", desc: "Learn React" },
];

export default function Events() {
  const [filter, setFilter] = useState("all");
  const today = new Date();

  const filtered = eventsData.filter(e => {
    if (filter === "upcoming") return new Date(e.date) >= today;
    if (filter === "past") return new Date(e.date) < today;
    return true;
  });

  return (
    <div className="min-h-screen p-10">
      
      <h1 className="text-4xl font-bold text-red-500 mb-6">Events</h1>

      <div className="flex gap-4 mb-6">
        <button onClick={() => setFilter("all")} className="bg-red-500 px-4 py-2 rounded">All</button>
        <button onClick={() => setFilter("upcoming")} className="bg-green-500 px-4 py-2 rounded">Upcoming</button>
        <button onClick={() => setFilter("past")} className="bg-gray-500 px-4 py-2 rounded">Past</button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map(e => (
          <motion.div
            key={e.id}
            whileHover={{ scale: 1.08 }}
            className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg"
          >
            <h2 className="text-xl font-bold text-red-400">{e.title}</h2>
            <p className="text-gray-300">{e.date}</p>
            <p className="text-gray-400">{e.desc}</p>
          </motion.div>
        ))}
      </div>

    </div>
  );
}