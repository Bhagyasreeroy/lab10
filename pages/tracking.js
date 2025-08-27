import Head from 'next/head';
import Navbar from '../components/Navbar';
import { useState } from 'react';
import Link from 'next/link';

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState('');

  return (
    <div>
      <Head>
        <title>Shipment Tracking - Global Logistics</title>
        <meta name="description" content="Track your shipment with Global Logistics" />
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Track Your Shipment</h1>
          <p className="text-xl mt-4">Real-time updates on your shipment's status</p>
        </div>
      </section>

      {/* Tracking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-6">Enter Tracking Details</h2>
            <div className="mb-6">
              <label htmlFor="tracking-number" className="block text-gray-700 mb-2">Tracking Number</label>
              <div className="flex">
                <input
                  type="text"
                  id="tracking-number"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="e.g., GL123456789"
                  className="flex-grow px-4 py-3 rounded-l-lg border-2 border-blue-500 focus:outline-none"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-r-lg transition duration-300">
                  Track
                </button>
              </div>
            </div>
            <div className="mb-6">
              <p className="text-gray-600">Don't know your tracking number? <a href="#" className="text-blue-600 hover:underline">Contact us</a> for assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking Results */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How Tracking Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-blue-600 text-4xl mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3">Enter Tracking Number</h3>
              <p className="text-gray-600">Locate your tracking number on your receipt or shipping confirmation email.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-blue-600 text-4xl mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3">View Status</h3>
              <p className="text-gray-600">See real-time updates on your shipment's current location and estimated delivery.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-blue-600 text-4xl mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3">Receive Updates</h3>
              <p className="text-gray-600">Opt in for email or SMS notifications about important shipment milestones.</p>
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