import { FiPackage, FiClock, FiCheckCircle, FiTruck } from 'react-icons/fi';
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

export default function RecentOrders() {
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Recent Orders</h3>
        <div className="flow-root">
          <ul className="-my-5 divide-y divide-gray-200">
            {mockOrders.map((order) => (
              <li key={order.id} className="py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(order.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {order.customerName}
                      </p>
                      <div className="ml-2 flex-shrink-0 flex">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{order.id}</span>
                        <span>•</span>
                        <span>{order.items} items</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        ${order.total.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <a
            href="/orders"
            className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            View all orders
          </a>
        </div>
      </div>
    </div>
  );
}
