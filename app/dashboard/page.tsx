'use client';

import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import Link from 'next/link';
import { useAuthStore } from '@/app/store/authStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const cards = [
    {
      title: 'Users Management',
      description: 'Browse, search, and manage user accounts',
      icon: PeopleIcon,
      href: '/dashboard/users',
      gradient: 'from-blue-500 to-cyan-500',
      hoverGradient: 'from-blue-600 to-cyan-600',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Products Management',
      description: 'Browse, search, and manage product catalog',
      icon: InventoryIcon,
      href: '/dashboard/products',
      gradient: 'from-purple-500 to-pink-500',
      hoverGradient: 'from-purple-600 to-pink-600',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="w-full h-full space-y-6 sm:space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-lg">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="text-blue-100 text-sm sm:text-base lg:text-lg">
          Manage your users and products from the admin dashboard
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group block animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-soft hover:shadow-strong transition-all duration-300 transform hover:scale-[1.02] border border-gray-100 h-full">
                <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 ${card.iconBg} rounded-lg sm:rounded-xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`text-2xl sm:text-3xl ${card.iconColor}`} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-500 mb-4 text-sm sm:text-base">{card.description}</p>
                <div className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent group-hover:${card.hoverGradient} transition-all`}>
                  <span>Get started</span>
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-soft border border-gray-100">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <Link
            href="/dashboard/users"
            className="p-3 sm:p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:border-blue-300 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <PeopleIcon className="text-blue-600 text-lg sm:text-xl" />
              <span className="font-medium text-gray-700 text-sm sm:text-base">View All Users</span>
            </div>
          </Link>
          <Link
            href="/dashboard/products"
            className="p-3 sm:p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:border-purple-300 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <InventoryIcon className="text-purple-600 text-lg sm:text-xl" />
              <span className="font-medium text-gray-700 text-sm sm:text-base">View All Products</span>
            </div>
          </Link>
          <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-100">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-300"></div>
              <span className="font-medium text-gray-500 text-sm sm:text-base">More coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
