// 'use client';

// import { FiDollarSign, FiShoppingCart, FiUsers, FiPackage } from 'react-icons/fi';
// import StatsCard from '@/components/StatsCard';
// import SalesChart from '@/components/SalesChart';
// import RecentOrders from '@/components/RecentOrders';
// import TopProducts from '@/components/TopProducts';
// import Login from '@/components/Login';
// import AddProduct from '@/components/Addproduct';
// import Addcategory from '@/components/Addcategory';

// const stats = [
//   {
//     title: 'Total Revenue',
//     value: '$45,231.89',
//     change: '+20.1%',
//     changeType: 'increase' as const,
//     icon: <FiDollarSign className="h-8 w-8 text-green-500" />,
//   },
//   {
//     title: 'Total Orders',
//     value: '2,350',
//     change: '+15.3%',
//     changeType: 'increase' as const,
//     icon: <FiShoppingCart className="h-8 w-8 text-blue-500" />,
//   },
//   {
//     title: 'Total Customers',
//     value: '1,423',
//     change: '+8.2%',
//     changeType: 'increase' as const,
//     icon: <FiUsers className="h-8 w-8 text-purple-500" />,
//   },
//   {
//     title: 'Total Products',
//     value: '156',
//     change: '+3.1%',
//     changeType: 'increase' as const,
//     icon: <FiPackage className="h-8 w-8 text-orange-500" />,
//   },
// ];

// export default function Home() {
//   return (
//     <>
//       {/* Page header */}
//       <div className="mb-8">
//         <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
//         <p className="mt-1 text-sm text-gray-600">
//           Welcome back! Here's what's happening with your store today.
//         </p>
//       </div>

//       {/* Stats grid */}
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
//         {stats.map((stat, index) => (
//           <StatsCard
//             key={index}
//             title={stat.title}
//             value={stat.value}
//             change={stat.change}
//             changeType={stat.changeType}
//             icon={stat.icon}
//           />
//         ))}
//       </div>

//       {/* Charts and tables grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Sales Chart */}
//         <div className="lg:col-span-2">
//           <SalesChart type="bar" />
//         </div>

//         {/* Recent Orders */}
//         <div className="lg:col-span-1">
//           <RecentOrders />
//         </div>
//       </div>

//       {/* Revenue Chart and Top Products */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
//         <SalesChart type="line" />
//         <TopProducts />
//       </div>

//       {/* Login Component */}
//       <div className="mt-8">
//         <Login />
//       </div>

//       {/* Add Product Component */}
//       <div className="mt-8">
//         <AddProduct />
//       </div>

//       {/* Add Category Component */}
//       <div className="mt-8">
//         <Addcategory />
//       </div>
//     </>
//   );
// }

import Login from '@/components/Login';

export default function Home() {
  return (
    <div className="flex items-center justify-center ">
      <div className="w-full max-w-md">
        <Login />
      </div>
    </div>
  );
}