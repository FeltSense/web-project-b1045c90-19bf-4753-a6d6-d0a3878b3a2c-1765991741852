'use client';

import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              Nexus
            </Link>
            <p className="text-slate-400 mt-4 text-sm leading-relaxed">
              Intelligent technology solutions for the modern enterprise.
            </p>
            <div className="flex gap-5 mt-8">
              <a 
                href="#" 
                className="text-slate-500 hover:text-violet-400 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-slate-500 hover:text-violet-400 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-slate-500 hover:text-violet-400 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-slate-500 hover:text-violet-400 transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">Product</h4>
            <div className="space-y-4">
              <Link href="#services" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Features
              </Link>
              <Link href="#pricing" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Pricing
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Security
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Roadmap
              </Link>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">Company</h4>
            <div className="space-y-4">
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                About Us
              </Link>
              <Link href="#testimonials" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Customers
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Blog
              </Link>
              <Link href="#contact" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <div className="space-y-4">
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Cookie Policy
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white transition-colors duration-300 text-sm">
                Status
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Nexus. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-slate-500 hover:text-slate-300 transition-colors duration-300 text-sm">
              Status Page
            </Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 transition-colors duration-300 text-sm">
              Changelog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
