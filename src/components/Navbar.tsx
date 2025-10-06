import React from "react";

const Navbar: React.FC = () => (
  <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">
    <div className="font-bold text-xl">NeuraLearn</div>
    <div className="space-x-4">
      <a href="/" className="hover:text-blue-400">Home</a>
      <a href="/dashboard" className="hover:text-blue-400">Dashboard</a>
      <a href="/wellness" className="hover:text-blue-400">Wellness</a>
      <a href="/profile" className="hover:text-blue-400">Profile</a>
    </div>
  </nav>
);

export default Navbar;
