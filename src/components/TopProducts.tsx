import { FiStar, FiTrendingUp } from 'react-icons/fi';
import { Product } from '@/types';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    category: 'Electronics',
    price: 99.99,
    stock: 45,
    sales: 234,
    image: '/api/placeholder/60/60',
    status: 'active',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    category: 'Electronics',
    price: 199.99,
    stock: 23,
    sales: 156,
    image: '/api/placeholder/60/60',
    status: 'active',
    createdAt: '2024-01-02',
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    category: 'Clothing',
    price: 29.99,
    stock: 89,
    sales: 445,
    image: '/api/placeholder/60/60',
    status: 'active',
    createdAt: '2024-01-03',
  },
  {
    id: '4',
    name: 'Ceramic Coffee Mug',
    category: 'Home & Kitchen',
    price: 15.99,
    stock: 67,
    sales: 289,
    image: '/api/placeholder/60/60',
    status: 'active',
    createdAt: '2024-01-04',
  },
  {
    id: '5',
    name: 'Wireless Charging Pad',
    category: 'Electronics',
    price: 49.99,
    stock: 34,
    sales: 178,
    image: '/api/placeholder/60/60',
    status: 'active',
    createdAt: '2024-01-05',
  },
];

export default function TopProducts() {
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Top Products</h3>
          <FiTrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <div className="flow-root">
          <ul className="-my-5 divide-y divide-gray-200">
            {mockProducts.map((product, index) => (
              <li key={product.id} className="py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 rounded-lg bg-gray-200 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">#{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {product.name}
                      </p>
                      <div className="ml-2 flex-shrink-0 flex items-center">
                        <span className="text-sm font-medium text-gray-900">
                          {product.sales} sales
                        </span>
                      </div>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{product.category}</span>
                        <span>•</span>
                        <span>{product.stock} in stock</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        ${product.price.toFixed(2)}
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
            href="/products"
            className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            View all products
          </a>
        </div>
      </div>
    </div>
  );
}
