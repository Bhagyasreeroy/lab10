import Head from 'next/head';
import Navbar from '../components/Navbar';
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: "Air Freight",
      description: "Fast and reliable air cargo services to destinations worldwide with real-time tracking and customs clearance.",
      icon: "✈️"
    },
    {
      title: "Ocean Freight",
      description: "Cost-effective container shipping solutions for all your international shipping needs with comprehensive logistics support.",
      icon: "🚢"
    },
    {
      title: "Road Transportation",
      description: "Efficient trucking services for domestic and cross-border shipments with flexible scheduling options.",
      icon: "🚚"
    },
    {
      title: "Warehousing",
      description: "Secure storage solutions with advanced inventory management and distribution services.",
      icon: "🏭"
    },
    {
      title: "Supply Chain Management",
      description: "End-to-end supply chain solutions optimized for efficiency, visibility, and cost-effectiveness.",
      icon: "📊"
    },
    {
      title: "Customs Brokerage",
      description: "Expert customs clearance services to ensure smooth cross-border transactions and compliance.",
      icon: "📑"
    }
  ];

  return (
    <div>
      <Head>
        <title>Our Services - Global Logistics</title>
        <meta name="description" content="Comprehensive logistics services from Global Logistics" />
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="text-xl mt-4">Comprehensive logistics solutions for your global supply chain</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 border border-gray-100">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <button className="mt-4 text-blue-600 font-semibold hover:text-blue-800 transition duration-300">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
<section className="py-16 bg-blue-100 text-blue-900">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-6">Ready to Simplify Your Logistics?</h2>
    <p className="text-xl mb-8 max-w-2xl mx-auto">Get a free consultation and quote for your shipping needs</p>
    <button className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-md">
      Request a Quote
    </button>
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