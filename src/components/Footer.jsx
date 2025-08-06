import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 px-4 w-full mt-12 rounded-t-2xl">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
        
        {/* Logo / Brand */}
        <div className="text-lg font-bold tracking-wide">
          Blog
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-400">
          &copy; 2025 All rights reserved.
        </div>

        {/* Social Icons */}
        <div className="flex gap-5">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" 
             className="hover:text-blue-400 transition">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
             className="hover:text-blue-500 transition">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
             className="hover:text-pink-400 transition">
            <Instagram className="w-5 h-5" />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

