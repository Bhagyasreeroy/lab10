import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Global Logistics - Worldwide Shipping Solutions</title>
        <meta name="description" content="Global Logistics provides worldwide shipping and supply chain solutions" />
        <link rel="icon" href="/favicon.ico" />
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
  <div className="container mx-auto px-4 text-center">
    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-blue-100">Global Logistics Solutions</h1>
    <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-200">Efficient, reliable, and comprehensive logistics services to connect your business to the world</p>
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <Link href="/services" className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 px-6 rounded-lg transition duration-300 shadow-lg">
        Our Services
      </Link>
      <Link href="/contact" className="bg-transparent hover:bg-blue-500 border-2 border-blue-300 text-blue-100 hover:text-white font-bold py-3 px-6 rounded-lg transition duration-300">
        Get a Quote
      </Link>
    </div>
  </div>
</section>

      {/* Services Preview */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="service-card bg-white p-6 rounded-lg shadow-md transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Air Freight</h3>
              <p className="text-gray-600">Fast and secure air freight services to destinations worldwide with real-time tracking.</p>
            </div>
            <div className="service-card bg-white p-6 rounded-lg shadow-md transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Ocean Freight</h3>
              <p className="text-gray-600">Cost-effective ocean freight solutions for large shipments with comprehensive customs clearance.</p>
            </div>
            <div className="service-card bg-white p-6 rounded-lg shadow-md transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Warehousing</h3>
              <p className="text-gray-600">Secure storage solutions with inventory management and distribution services.</p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="text-blue-600 font-semibold hover:text-blue-800 transition duration-300">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Tracking CTA */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Track Your Shipment</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Enter your tracking number to get real-time updates on your shipment's status</p>
          <div className="max-w-md mx-auto flex">
            <input type="text" placeholder="Enter tracking number" className="flex-grow px-4 py-3 rounded-l-lg border-2 border-blue-500 focus:outline-none" />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-r-lg transition duration-300">
              Track
            </button>
          </div>
          <div className="mt-4">
            <Link href="/tracking" className="text-blue-600 font-semibold hover:text-blue-800 transition duration-300">
              Advanced Tracking Options
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Global Logistics</h3>
              <p className="text-blue-200">Worldwide shipping and supply chain solutions for businesses of all sizes.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-blue-200 hover:text-white transition duration-300">Home</Link></li>
                <li><Link href="/about" className="text-blue-200 hover:text-white transition duration-300">About Us</Link></li>
                <li><Link href="/services" className="text-blue-200 hover:text-white transition duration-300">Services</Link></li>
                <li><Link href="/contact" className="text-blue-200 hover:text-white transition duration-300">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-blue-200 hover:text-white transition duration-300">Air Freight</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition duration-300">Ocean Freight</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition duration-300">Warehousing</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition duration-300">Supply Chain</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <address className="not-italic text-blue-200">
                <p>123 Logistics Way</p>
                <p>New York, NY 10001</p>
                <p className="mt-2">+1 (555) 123-4567</p>
                <p>info@globallogistics.com</p>
              </address>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; {new Date().getFullYear()} Global Logistics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}