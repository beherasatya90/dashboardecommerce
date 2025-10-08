'use client';

import { useState } from 'react';
import { FiSearch, FiFilter, FiEye, FiPackage, FiClock, FiCheckCircle, FiTruck, FiX } from 'react-icons/fi';
import { Order } from '@/types';

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    email: 'john@example.com',
    status: 'processing',
    total: 299.99,
    items: 3,
    createdAt: '2024-01-15',
    shippingAddress: '123 Main St, City, State',
  },
  {
    id: 'ORD-002',
    customerName: 'Jane Smith',
    email: 'jane@example.com',
    status: 'shipped',
    total: 149.50,
    items: 1,
    createdAt: '2024-01-14',
    shippingAddress: '456 Oak Ave, City, State',
  },
  {
    id: 'ORD-003',
    customerName: 'Mike Johnson',
    email: 'mike@example.com',
    status: 'delivered',
    total: 89.99,
    items: 2,
    createdAt: '2024-01-13',
    shippingAddress: '789 Pine St, City, State',
  },
  {
    id: 'ORD-004',
    customerName: 'Sarah Wilson',
    email: 'sarah@example.com',
    status: 'pending',
    total: 199.99,
    items: 4,
    createdAt: '2024-01-12',
    shippingAddress: '321 Elm St, City, State',
  },
  {
    id: 'ORD-005',
    customerName: 'David Brown',
    email: 'david@example.com',
    status: 'cancelled',
    total: 79.99,
    items: 1,
    createdAt: '2024-01-11',
    shippingAddress: '654 Maple St, City, State',
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'pending':
      return <FiClock className="h-4 w-4 text-yellow-500" />;
    case 'processing':
      return <FiPackage className="h-4 w-4 text-blue-500" />;
    case 'shipped':
      return <FiTruck className="h-4 w-4 text-purple-500" />;
    case 'delivered':
      return <FiCheckCircle className="h-4 w-4 text-green-500" />;
    case 'cancelled':
      return <FiX className="h-4 w-4 text-red-500" />;
    default:
      return <FiClock className="h-4 w-4 text-gray-500" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'processing':
      return 'bg-blue-100 text-blue-800';
    case 'shipped':
      return 'bg-purple-100 text-purple-800';
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  return (
    <>
      {/* Page header */}
      <div className="mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage and track customer orders.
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
                placeholder="Search orders..."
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

      {/* Orders table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Orders ({filteredOrders.length})
          </h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {filteredOrders.map((order) => (
            <li key={order.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      {getStatusIcon(order.status)}
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-gray-900">
                          {order.customerName}
                        </p>
                        <span
                          className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                        >
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{order.email}</span>
                        <span className="mx-2">•</span>
                        <span>{order.id}</span>
                        <span className="mx-2">•</span>
                        <span>{order.items} items</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.shippingAddress}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ${order.total.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.createdAt}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-500">
                        <FiEye className="h-4 w-4" />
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
