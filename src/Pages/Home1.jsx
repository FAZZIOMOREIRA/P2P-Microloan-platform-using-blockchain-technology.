/*import React from "react";
import { Link } from "react-router-dom";

export default function Home1() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Navbar *}
      <header className="bg-white shadow">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-blue-600">P2P Lending</h1>
          <ul className="flex gap-6">
            <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
            <li><a href="#about" className="hover:text-blue-600">About Us</a></li>
            <li><a href="#how" className="hover:text-blue-600">How It Works</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact Us</a></li>
            <li><Link to="/marketplace" className="hover:text-blue-600">Marketplace</Link></li>
            <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
            <li><Link to="/register" className="hover:text-blue-600">Register</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section *}
      <section id="home" className="text-center py-20 bg-blue-50">
        <h2 className="text-3xl font-bold mb-4">Welcome to P2P Lending Platform</h2>
        <p className="mb-6 text-gray-600">
          Borrow and lend money directly with people, securely and transparently.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Get Started
          </Link>
          <a
            href="#how"
            className="px-6 py-2 rounded border border-blue-600 text-blue-600 hover:bg-blue-100"
          >
            Learn More
          </a>
          <Link
            to="/marketplace"
            className="px-6 py-2 rounded bg-gray-800 text-white hover:bg-gray-900"
          >
            Browse Marketplace (Guest)
          </Link>
        </div>
      </section>

      {/* About Us *}
      <section id="about" className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold mb-4">About Us</h3>
        <p className="text-gray-600">
          Our mission is to make finance accessible to everyone by connecting
          borrowers and lenders directly. With cutting-edge security and
          transparent processes, we empower people to manage their money smarter.
        </p>
        
        <img
            src="/images/About.jpg"
            alt="About"
            className="img-small"
         />
      </section>

      {/* How It Works *}
      <section id="how" className="bg-white px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-4">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="font-bold mb-2">1. Register</h4>
              <p className="text-gray-600">Create an account as a borrower or lender.</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="font-bold mb-2">2. Apply / Invest</h4>
              <p className="text-gray-600">
                Borrowers apply for loans, while lenders choose opportunities.
              </p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="font-bold mb-2">3. Get Connected</h4>
              <p className="text-gray-600">
                Our platform matches borrowers with lenders securely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us *}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>
        <p className="text-gray-600 mb-6">
          Have questions? Reach out and we’ll be happy to assist you.
        </p>
        <a
          href="mailto:info@p2plending.com"
          className="px-6 py-2 rounded bg-green-600 text-white hover:bg-green-700"
        >
          Email Us
        </a>
      </section>

      {/* Footer *}
      <footer className="bg-gray-800 text-white text-center py-6 mt-10">
        <p>© {new Date().getFullYear()} P2P Lending. All rights reserved.</p>
      </footer>
    </div>
  );
}
  */


// Home1.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../home1.css";

export default function Home1() {
  return (
    <div className="home1">

      {/* Hero Section - Fullscreen Centered */}
      <section className="fullscreen">
        <h2 className="fullscreen-title">
          Finance Made Simple and Secure
        </h2>
        <p className="fullscreen-sub">
          Connect borrowers and lenders directly with transparent,
          technology-driven solutions for smarter financial decisions.
        </p>
        <div className="fullscreen-actions">
          <Link to="/register" className="btn btn-primary">Get Started</Link>
          <a href="#how" className="btn btn-outline">Learn More</a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="fullscreen">
        <h3>Why Choose Us</h3>
        <h4>Transparent Lending</h4>
        <p>Every transaction is clear, secure, and traceable to ensure fairness.</p>
        <h4>Smart Matching</h4>
        <p>Our platform connects borrowers and lenders efficiently and reliably.</p>
        <h4>Proven Security</h4>
        <p>With modern encryption and verification systems, your money is always safe.</p>
      </section>

      {/* How It Works */}
      <section id="how" className="fullscreen">
        <h3>How It Works</h3>
        <h4>1. Register</h4>
        <p>Create your borrower or lender profile.</p>
        <h4>2. Apply / Invest</h4>
        <p>Borrowers apply for loans, lenders invest.</p>
        <h4>3. Get Connected</h4>
        <p>We securely match lenders with borrowers.</p>
      </section>

      {/* Contact */}
      <section id="contact" className="fullscreen">
        <h3>Get in Touch</h3>
        <p>Have questions? Reach out and we’ll be happy to assist you.</p>
        <a href="mailto:info@p2plending.com" className="btn btn-primary">Email Us</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} P2P Lending. All rights reserved.</p>
          <ul className="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
  