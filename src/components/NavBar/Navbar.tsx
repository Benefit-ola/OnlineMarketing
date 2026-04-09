export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-6">
      
      {/* Left Links */}
      <div className="flex gap-8 text-sm tracking-wide">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#project">Project</a>
        <a href="#tools">Tools</a>
        <a href="#contact">Contact</a>
      </div>

      {/* Page Number */}
      <div className="text-lg">01</div>
      
    </nav>
  );
}