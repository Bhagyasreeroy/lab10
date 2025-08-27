import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-xl font-bold">
            <img src="/logo.png" alt="Global Logistics" className="h-10" />
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-300 transition duration-300">Home</Link>
            <Link href="/about" className="hover:text-blue-300 transition duration-300">About</Link>
            <Link href="/services" className="hover:text-blue-300 transition duration-300">Services</Link>
            <Link href="/tracking" className="hover:text-blue-300 transition duration-300">Tracking</Link>
            <Link href="/contact" className="hover:text-blue-300 transition duration-300">Contact</Link>
          </div>
          <div className="md:hidden">
            <button className="mobile-menu-button">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;