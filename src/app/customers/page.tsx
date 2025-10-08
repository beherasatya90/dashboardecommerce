'use client';

import { useState } from 'react';
import { FiSearch, FiFilter, FiMail, FiPhone, FiDollarSign, FiShoppingCart } from 'react-icons/fi';
import { Customer } from '@/types';

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    totalOrders: 12,
    totalSpent: 2456.78,
    lastOrder: '2024-01-15',
    status: 'active',
    avatar: '/api/placeholder/40/40',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 (555) 234-5678',
    totalOrders: 8,
    totalSpent: 1234.56,
    lastOrder: '2024-01-14',
    status: 'active',
    avatar: '/api/placeholder/40/40',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1 (555) 345-6789',
    totalOrders: 3,
    totalSpent: 456.78,
    lastOrder: '2024-01-13',
    status: 'active',
    avatar: '/api/placeholder/40/40',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    phone: '+1 (555) 456-7890',
    totalOrders: 15,
    totalSpent: 3456.89,
    lastOrder: '2024-01-12',
    status: 'active',
    avatar: '/api/placeholder/40/40',
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david@example.com',
    phone: '+1 (555) 567-8901',
    totalOrders: 1,
    totalSpent: 89.99,
    lastOrder: '2024-01-11',
    status: 'inactive',
    avatar: '/api/placeholder/40/40',
  },
];

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || customer.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = ['all', 'active', 'inactive'];

  return (
    <>
      {/* Page header */}
      <div className="mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your customer database and view customer insights.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiSearch className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search customers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>
                        {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <FiFilter className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

      {/* Customers table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Customers ({filteredCustomers.length})
          </h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {filteredCustomers.map((customer) => (
            <li key={customer.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-gray-900">
                          {customer.name}
                        </p>
                        <span
                          className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            customer.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {customer.status}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FiMail className="h-3 w-3 mr-1" />
                        <span className="mr-4">{customer.email}</span>
                        <FiPhone className="h-3 w-3 mr-1" />
                        <span>{customer.phone}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FiShoppingCart className="h-3 w-3 mr-1" />
                        <span className="mr-4">{customer.totalOrders} orders</span>
                        <span>Last order: {customer.lastOrder}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 flex items-center">
                        <FiDollarSign className="h-3 w-3 mr-1" />
                        ${customer.totalSpent.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        Total spent
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
