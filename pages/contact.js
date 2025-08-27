import Head from 'next/head';
import Navbar from '../components/Navbar';
import { useState } from 'react';
import Link from 'next/link';
import Map from '../components/Map';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your message. We will contact you soon!');
  };

  return (
    <div>
      <Head>
        <title>Contact Us - Global Logistics</title>
        <meta name="description" content="Contact Global Logistics for shipping quotes and information" />
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="text-xl mt-4">Get in touch with our logistics experts</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                  ></textarea>
                </div>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Headquarters</h3>
                  <address className="not-italic text-gray-600">
                    <p>123 Logistics Way</p>
                    <p>New York, NY 10001</p>
                    <p>United States</p>
                  </address>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Phone & Email</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-gray-600">info@globallogistics.com</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Office Hours</h3>
                  <p className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Saturday: 9:00 AM - 1:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Regional Offices</h3>
                  <p className="text-gray-600">London, United Kingdom</p>
                  <p className="text-gray-600">Singapore</p>
                  <p className="text-gray-600">Dubai, UAE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Global Network</h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-center">Our Locations in New York</h3>
              <Map />
              <div className="mt-6 text-center">
                <p className="text-gray-600">We have logistics centers strategically located throughout the New York metropolitan area for efficient distribution.</p>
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