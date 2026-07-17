import React from 'react';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-heading font-extrabold text-brand-500">
                WavsMarket
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              The premier marketplace for high-quality beats. Empowering producers and artists worldwide.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-4">Marketplace</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Browse</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Top Charts</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Producers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-brand-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Licensing Info</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-4">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-zinc-400 hover:text-brand-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-brand-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-brand-500 transition-colors"><Youtube size={20} /></a>
            </div>
            <p className="text-xs text-zinc-500">&copy; 2024 WavsMarket. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;