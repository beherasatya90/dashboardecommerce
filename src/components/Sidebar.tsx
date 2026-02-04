'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
//import { GrUserAdmin } from "react-icons/gr";
import { BiCategory } from "react-icons/bi";
import { GiTatteredBanner,GiKnightBanner } from "react-icons/gi";
import { IoMan } from "react-icons/io5";
import { FcAbout } from "react-icons/fc";
import { MdContactPhone } from "react-icons/md";
import {
  FiHome,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiBarChart,
  FiSettings,
  FiMenu,
  FiX,
  FiTrendingUp,
  FiDollarSign,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';

const navigation = [
  // { name: 'Login', href: '/', icon: GrUserAdmin },
  { name: 'Dashboard', href: '/dashboard', icon: FiHome },
  {
    name: 'Aboutus',
    href: '#',
    icon: FcAbout,
    subItems: [
      { name: 'Add AboutusBanner', href: '/aboutus/addaboutusbanner' },
      { name: 'List AboutusBanner', href: '/aboutus/listaboutusbanner' },
    ],
  },
  {
    name: 'Contactus',
    href: '#',
    icon: MdContactPhone,
    subItems: [
      { name: 'Add ContactusBanner', href: '/contactus/addcontactusbanner' },
      { name: 'List ContactusBanner', href: '/contactus/listaboutusbanner' },
    ],
  },
  {
    name: 'Banner',
    href: '#',
    icon: GiTatteredBanner,
    subItems: [
      { name: 'Add Banner', href: '/banner/addbanner' },
      { name: 'List Banner', href: '/banner/listbanner' },
    ],
  },
  {
    name: 'OfferBanner',
    href: '#',
    icon: GiKnightBanner,
    subItems: [
      { name: 'Add OfferBanner', href: '/offerbanner/addofferbanner' },
      { name: 'List OfferBanner', href: '/offerbanner/listofferbanner' },
    ],
  },
  {
    name: 'Partner',
    href: '#',
    icon: IoMan,
    subItems: [
      { name: 'Add Partner', href: '/partner/addpartner' },
      { name: 'List Partner', href: '/partner/listpartner' },
    ],
  },
  {
    name: 'Products',
    href: '#',
    icon: FiPackage,
    subItems: [
      { name: 'All Products', href: '/products/allproduct' },
      { name: 'Add Product', href: '/products/addproduct' },
    ],
  },
  {
    name: 'Category',
    href: '#',
    icon: BiCategory,
    subItems: [
      { name: 'List Category', href: '/category/listcategory' },
      { name: 'Add Category', href: '/category/addcategory' },
    ],
  },
  { name: 'Orders', href: '/orders', icon: FiShoppingCart },
  { name: 'Customers', href: '/customers', icon: FiUsers },
  { name: 'Analytics', href: '/analytics', icon: FiBarChart },
  { name: 'Settings', href: '/settings', icon: FiSettings },
];

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null); // track open dropdown
  const pathname = usePathname();

  const handleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const renderNavItem = (item: any) => {
    const isActive = pathname === item.href;

    if (item.subItems) {
      const isDropdownOpen = openDropdown === item.name;
      return (
        <div key={item.name}>
          <button
            onClick={() => handleDropdown(item.name)}
            className={`w-full flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md transition-colors ${isDropdownOpen ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
          >
            <div className="flex items-center">
              <item.icon className={`mr-3 h-5 w-5 ${isDropdownOpen ? 'text-blue-500' : 'text-gray-400'}`} />
              {item.name}
            </div>
            {isDropdownOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          {isDropdownOpen && (
            <div className="ml-8 mt-1 space-y-1">
              {item.subItems.map((sub: any) => (
                <Link
                  key={sub.name}
                  href={sub.href}
                  className={`block px-2 py-1 text-sm rounded-md transition-colors ${pathname === sub.href
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.name}
        href={item.href}
        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          }`}
      >
        <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-500' : 'text-gray-400'}`} />
        {item.name}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex h-full w-64 flex-col bg-white shadow-xl overflow-y-auto">
          <div className="flex h-16 items-center justify-between px-4">
            <h1 className="text-xl font-bold text-gray-900">Ecommerce Dashboard</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
            >
              <FiX className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map(renderNavItem)}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <div className="flex items-center">
              <FiTrendingUp className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Ecommerce Dashboard</span>
            </div>
          </div>
          <div className="mt-8 flex-grow flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {navigation.map(renderNavItem)}
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile menu button */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
          >
            <FiMenu className="h-6 w-6" />
          </button>
          <div className="flex items-center">
            <FiTrendingUp className="h-6 w-6 text-blue-600" />
            <span className="ml-2 text-lg font-bold text-gray-900">Dashboard</span>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>
    </>
  );
}
