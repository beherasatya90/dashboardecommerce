'use client';

import { FiTrendingUp, FiUsers, FiShoppingCart, FiDollarSign } from 'react-icons/fi';
import SalesChart from '@/components/SalesChart';
import StatsCard from '@/components/StatsCard';

const analyticsStats = [
  {
    title: 'Total Revenue',
    value: '$89,231.89',
    change: '+12.5%',
    changeType: 'increase' as const,
    icon: <FiDollarSign className="h-8 w-8 text-green-500" />,
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '+0.4%',
    changeType: 'increase' as const,
    icon: <FiTrendingUp className="h-8 w-8 text-blue-500" />,
  },
  {
    title: 'Average Order Value',
    value: '$127.50',
    change: '+8.2%',
    changeType: 'increase' as const,
    icon: <FiShoppingCart className="h-8 w-8 text-purple-500" />,
  },
  {
    title: 'New Customers',
    value: '1,234',
    change: '+15.3%',
    changeType: 'increase' as const,
    icon: <FiUsers className="h-8 w-8 text-orange-500" />,
  },
];

export default function AnalyticsPage() {
  return (
    <>
      {/* Page header */}
      <div className="mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="mt-1 text-sm text-gray-600">
            Detailed insights and performance metrics for your store.
          </p>
        </div>
      </div>

      {/* Analytics Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {analyticsStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SalesChart type="bar" />
        <SalesChart type="line" />
      </div>

      {/* Additional Analytics Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Top Categories</h3>
            <div className="space-y-4">
              {[
                { name: 'Electronics', sales: 45, percentage: 35 },
                { name: 'Clothing', sales: 32, percentage: 25 },
                { name: 'Home & Kitchen', sales: 28, percentage: 22 },
                { name: 'Books', sales: 15, percentage: 12 },
                { name: 'Sports', sales: 8, percentage: 6 },
              ].map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-900">{category.name}</span>
                      <span className="text-gray-500">{category.sales} sales</span>
                    </div>
                    <div className="mt-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${category.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sales by Device */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Sales by Device</h3>
            <div className="space-y-4">
              {[
                { name: 'Desktop', sales: 156, percentage: 52 },
                { name: 'Mobile', sales: 89, percentage: 30 },
                { name: 'Tablet', sales: 55, percentage: 18 },
              ].map((device, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`h-3 w-3 rounded-full mr-3 ${index === 0 ? 'bg-blue-500' :
                        index === 1 ? 'bg-green-500' : 'bg-purple-500'
                      }`}></div>
                    <span className="text-sm text-gray-900">{device.name}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {device.sales} sales ({device.percentage}%)
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'New order received', time: '2 min ago', type: 'order' },
                { action: 'Product updated', time: '5 min ago', type: 'product' },
                { action: 'New customer registered', time: '10 min ago', type: 'customer' },
                { action: 'Order shipped', time: '15 min ago', type: 'order' },
                { action: 'Stock alert triggered', time: '20 min ago', type: 'alert' },
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${activity.type === 'order' ? 'bg-blue-500' :
                      activity.type === 'product' ? 'bg-green-500' :
                        activity.type === 'customer' ? 'bg-purple-500' : 'bg-orange-500'
                    }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
