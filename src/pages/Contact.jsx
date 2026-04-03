import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) alert("Invalid Email");
    else alert("Submitted 🚀");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      
      <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md p-8 rounded-xl flex flex-col gap-4 w-96">
        
        <h2 className="text-2xl font-bold text-red-500">Contact Us</h2>

        <input placeholder="Name" className="p-2 rounded bg-black/50" required />

        <input
          placeholder="Email"
          className="p-2 rounded bg-black/50"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea placeholder="Message" className="p-2 rounded bg-black/50" />

        <button className="bg-red-500 p-2 rounded">Send</button>

      </form>

    </div>
  );
}