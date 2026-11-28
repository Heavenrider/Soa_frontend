import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HomeIcon, PlusCircleIcon, ListBulletIcon, ChartBarIcon, TagIcon } from '@heroicons/react/24/outline';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { user } = useAuth();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: HomeIcon },
    { name: 'Add Expense', path: '/expenses/new', icon: PlusCircleIcon },
    { name: 'All Expenses', path: '/expenses', icon: ListBulletIcon },
    { name: 'Reports', path: '/reports', icon: ChartBarIcon },
  ];

  if (user?.role === 'ADMIN') {
    links.push({ name: 'Categories', path: '/categories', icon: TagIcon });
  }

  return (
    <aside className={`bg-gray-800 text-white w-64 min-h-screen transition-transform transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-40`}>
      <div className="p-4 flex flex-col space-y-2 mt-4">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => `flex items-center space-x-2 p-3 rounded hover:bg-gray-700 ${isActive ? 'bg-primary' : ''}`}
          >
            <link.icon className="h-6 w-6" />
            <span>{link.name}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
