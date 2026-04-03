export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 flex justify-between px-8 py-4 bg-black/40 backdrop-blur-md border-b border-red-500/30">
      
      <h1 className="text-xl font-bold text-red-500">LeanIn ❤️</h1>

      <div className="flex gap-6">
        <a href="#home" className="hover:text-red-400">Home</a>
        <a href="#about" className="hover:text-red-400">About</a>
        <a href="#events" className="hover:text-red-400">Events</a>
        <a href="#team" className="hover:text-red-400">Team</a>
        <a href="#contact" className="hover:text-red-400">Contact</a>
      </div>
    </nav>
  );
}