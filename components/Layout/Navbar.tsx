import React from 'react';
import { Shirt, Layers, Settings, User } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 z-10 relative">
      <div className="flex items-center gap-2 text-indigo-600">
        <Shirt className="w-6 h-6" />
        <span className="font-bold text-lg tracking-tight text-gray-900">VirtuWear Studio</span>
      </div>
      
      <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
        <div className="flex items-center gap-1.5 hover:text-indigo-600 cursor-pointer transition-colors">
          <Layers className="w-4 h-4" /> Projects
        </div>
        <div className="flex items-center gap-1.5 hover:text-indigo-600 cursor-pointer transition-colors">
          <Settings className="w-4 h-4" /> Settings
        </div>
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700">
            <User className="w-4 h-4" />
        </div>
      </div>
    </nav>
  );
};