import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bars3Icon, UserCircleIcon } from '@heroicons/react/24/outline';

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <nav className="bg-[#1e3a5f] text-white flex justify-between items-center p-4 shadow-md">
      <div className="flex items-center space-x-4">
        <button onClick={toggleSidebar} className="md:hidden">
          <Bars3Icon className="h-6 w-6 text-white" />
        </button>
        <Link to="/dashboard" className="text-xl font-bold">SpendWise</Link>
      </div>
      
      <div className="relative">
        <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-2">
          <span>{user?.username}</span>
          <UserCircleIcon className="h-8 w-8 text-white" />
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg py-2 z-50">
            <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
