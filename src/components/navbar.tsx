export default function Navbar() {
  return (
    <nav className="w-full p-4 border-b">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="font-semibold text-lg">
          George Harland
        </div>
        <div className="flex gap-6">
          <a href="/" className="hover:text-gray-600 transition-colors">
            About
          </a>
          <a href="/" className="hover:text-gray-600 transition-colors">
            Projects
          </a>
          <a href="/" className="hover:text-gray-600 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}