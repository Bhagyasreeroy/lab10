import Head from 'next/head';
import Navbar from '../components/Navbar';
import Link from 'next/link';

export default function About() {
  return (
    <div>
      <Head>
        <title>About Us - Global Logistics</title>
        <meta name="description" content="Learn about Global Logistics and our mission" />
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">About Global Logistics</h1>
          <p className="text-xl mt-4">Your trusted partner in global supply chain solutions</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2005, Global Logistics has grown from a regional freight forwarder to a global
                logistics provider with operations in over 30 countries. Our mission is to simplify global
                trade and supply chain management for businesses of all sizes.
              </p>
              <p className="text-gray-600 mb-4">
                We combine industry expertise with cutting-edge technology to deliver customized logistics
                solutions that meet the unique needs of each client. Our team of experienced professionals
                is dedicated to ensuring your shipments arrive on time and in perfect condition.
              </p>
              <p className="text-gray-600">
                With a focus on innovation, sustainability, and customer service, we're committed to
                building long-term partnerships that help our clients succeed in the global marketplace.
              </p>
            </div>
            <div>
              <img src="/warehouse.jpg" alt="Our warehouse" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img src="/team.jpg" alt="CEO" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold">John Smith</h3>
              <p className="text-blue-600 mb-3">Chief Executive Officer</p>
              <p className="text-gray-600">With over 25 years of experience in the logistics industry...</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img src="/team.jpg" alt="COO" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold">Sarah Johnson</h3>
              <p className="text-blue-600 mb-3">Chief Operations Officer</p>
              <p className="text-gray-600">Sarah leads our global operations with a focus on efficiency...</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <img src="/team.jpg" alt="CFO" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold">Michael Chen</h3>
              <p className="text-blue-600 mb-3">Chief Financial Officer</p>
              <p className="text-gray-600">Michael brings extensive financial expertise to our organization...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">15+</p>
              <p>Years of Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">30+</p>
              <p>Countries Served</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">500+</p>
              <p>Team Members</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">98%</p>
              <p>On-Time Delivery</p>
            </div>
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