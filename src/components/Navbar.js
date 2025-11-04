'use client';

import { Menu } from 'lucide-react';

export default function Navbar({ toggleSidebar }) {
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center justify-between">
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-gray-600 dark:text-gray-300"
        >
          <Menu size={24} />
        </button>
        <div className="flex-1 text-center lg:text-left lg:ml-0">
          <h2 className="text-xl font-semibold">TaskFlow</h2>
        </div>
        <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
      </div>
    </header>
  );
}