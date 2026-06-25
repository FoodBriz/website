'use client';

import { Header } from '@/app/components';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

type TabType = 'overview' | 'profile' | 'orders' | 'addresses' | 'settings';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'profile' as TabType, label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { id: 'orders' as TabType, label: 'Orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
    { id: 'addresses' as TabType, label: 'Addresses', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    { id: 'settings' as TabType, label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
  ];

  const mockUser = {
    name: 'Rahul Sharma',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    avatar: 'RS',
    memberSince: 'January 2024',
  };

  const mockOrders = [
    { id: 'ORD-2024-001', date: '2024-06-20', status: 'Delivered', total: 1299, items: 3 },
    { id: 'ORD-2024-002', date: '2024-06-15', status: 'Shipped', total: 549, items: 2 },
    { id: 'ORD-2024-003', date: '2024-06-10', status: 'Processing', total: 899, items: 4 },
  ];

  const mockAddresses = [
    {
      id: '1', type: 'Home', name: 'Rahul Sharma', address: '123, Green Valley Apartments',
      city: 'Mumbai', state: 'Maharashtra', pincode: '400001', phone: '+91 98765 43210', isDefault: true,
    },
    {
      id: '2', type: 'Office', name: 'Rahul Sharma', address: '456, Tech Park, Sector 5',
      city: 'Pune', state: 'Maharashtra', pincode: '411001', phone: '+91 98765 43210', isDefault: false,
    },
  ];

  const statusColors: Record<string, string> = {
    Delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Shipped: 'bg-blue-100 text-blue-700 border-blue-200',
    Processing: 'bg-amber-100 text-amber-700 border-amber-200',
  };

  const statCards = [
    { label: 'Total Orders', value: mockOrders.length, icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', bg: 'bg-orange-50', iconColor: 'text-orange-600' },
    { label: 'Saved Addresses', value: mockAddresses.length, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', bg: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Wishlist Items', value: 5, icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', bg: 'bg-rose-50', iconColor: 'text-rose-600' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Welcome Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-8 text-white shadow-xl shadow-orange-500/20"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black mb-2 tracking-tight">Welcome back, {mockUser.name.split(' ')[0]}!</h2>
                  <p className="text-orange-100 font-medium">Member since {mockUser.memberSince}</p>
                </div>
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-2xl font-black backdrop-blur-sm border border-white/30">
                  {mockUser.avatar}
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {statCards.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1, duration: 0.4 }}
                  whileHover={{ y: -2, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 transition-all duration-300 cursor-default"
                >
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                    <svg className={`w-6 h-6 ${stat.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                    </svg>
                  </div>
                  <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-slate-500 text-sm mt-1 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-900">Recent Orders</h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-orange-600 hover:text-orange-700 font-bold text-sm hover:underline underline-offset-2 transition-all"
                >
                  View All
                </button>
              </div>
              <div className="divide-y divide-slate-50">
                {mockOrders.slice(0, 2).map((order) => (
                  <div key={order.id} className="px-6 py-4 hover:bg-slate-50/50 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{order.id}</p>
                        <p className="text-sm text-slate-500 mt-1 font-medium">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                        <p className="text-sm font-black text-slate-900 mt-1">₹{order.total}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        );

      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-black text-slate-900">Profile Information</h3>
              <p className="text-slate-500 text-sm mt-1 font-medium">Update your personal details</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-orange-500/25">
                  {mockUser.avatar}
                </div>
                <div>
                  <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all duration-300 hover:shadow-lg">
                    Change Photo
                  </button>
                  <p className="text-slate-400 text-xs mt-2 font-medium">JPG, PNG. Max 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Full Name', type: 'text', defaultValue: mockUser.name },
                  { label: 'Email', type: 'email', defaultValue: mockUser.email },
                  { label: 'Phone', type: 'tel', defaultValue: mockUser.phone },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">{field.label}</label>
                    <input
                      type={field.type}
                      defaultValue={field.defaultValue}
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all duration-300">
                  Cancel
                </button>
                <button className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-orange-500/25">
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        );

      case 'orders':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-black text-slate-900">Order History</h3>
              <p className="text-slate-500 text-sm mt-1 font-medium">Track and manage your orders</p>
            </div>
            <div className="divide-y divide-slate-50">
              {mockOrders.map((order) => (
                <div key={order.id} className="px-6 py-6 hover:bg-slate-50/50 transition-colors duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-bold text-slate-900">{order.id}</p>
                      <p className="text-sm text-slate-500 mt-1 font-medium">{order.date} • {order.items} items</p>
                    </div>
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold border ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-black text-slate-900">₹{order.total}</p>
                    <div className="flex gap-3">
                      <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-200 transition-all duration-300">
                        View Details
                      </button>
                      {order.status === 'Delivered' && (
                        <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-xl text-sm font-bold hover:bg-orange-200 transition-all duration-300">
                          Buy Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'addresses':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-black text-slate-900">Saved Addresses</h3>
                <p className="text-slate-500 text-sm mt-1 font-medium">Manage your delivery addresses</p>
              </div>
              <button className="px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold hover:from-orange-700 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-orange-500/25 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add New
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockAddresses.map((address) => (
                <motion.div
                  key={address.id}
                  whileHover={{ y: -2 }}
                  className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md ${
                    address.isDefault ? 'border-2 border-orange-500' : 'border border-slate-100'
                  }`}
                >
                  {address.isDefault && (
                    <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xs font-bold px-4 py-2">
                      Default Address
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-bold text-slate-900">{address.type}</p>
                        <p className="text-slate-500 text-sm font-medium">{address.name}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all duration-300">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed font-medium">
                      {address.address}<br />
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                    <p className="text-slate-500 text-sm mt-2 font-medium">{address.phone}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 'settings':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-lg font-black text-slate-900">Account Settings</h3>
                <p className="text-slate-500 text-sm mt-1 font-medium">Manage your account preferences</p>
              </div>
              <div className="divide-y divide-slate-50">
                {[
                  { label: 'Email Notifications', description: 'Receive order updates and promotional emails', enabled: true },
                  { label: 'SMS Notifications', description: 'Get SMS alerts for order status', enabled: true },
                  { label: 'Marketing Communications', description: 'Receive offers and recommendations', enabled: false },
                ].map((setting, index) => (
                  <div
                    key={index}
                    className="px-6 py-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors duration-200"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{setting.label}</p>
                      <p className="text-slate-500 text-sm mt-1 font-medium">{setting.description}</p>
                    </div>
                    <button
                      className={`w-12 h-7 rounded-full transition-all duration-300 relative ${
                        setting.enabled ? 'bg-orange-500' : 'bg-slate-200'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-all duration-300 ${
                          setting.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-lg font-black text-slate-900">Security</h3>
                <p className="text-slate-500 text-sm mt-1 font-medium">Password and authentication settings</p>
              </div>
              <div className="p-6 space-y-3">
                {[
                  { label: 'Change Password', description: 'Update your password' },
                  { label: 'Two-Factor Authentication', description: 'Add extra security to your account' },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-left hover:bg-slate-100 hover:border-slate-300 transition-all duration-300 flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{item.label}</p>
                      <p className="text-slate-500 text-sm mt-1 font-medium">{item.description}</p>
                    </div>
                    <svg className="w-5 h-5 text-slate-400 group-hover:text-orange-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-red-50 rounded-3xl border border-red-100 p-6">
              <h3 className="text-lg font-black text-red-900 mb-2">Danger Zone</h3>
              <p className="text-red-700 text-sm mb-4 font-medium">Once you delete your account, there is no going back. Please be certain.</p>
              <button className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25">
                Delete Account
              </button>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100/50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
            <Link href="/" className="hover:text-orange-600 transition-colors font-medium">
              Home
            </Link>
            <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-900 font-bold">My Account</span>
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLoading ? 'loading' : 'content'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}
            >
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h1 className="text-4xl font-black text-slate-900 tracking-tighter">My Account</h1>
                  <p className="text-slate-500 mt-2 text-lg font-medium">Manage your account settings and preferences</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-3">
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden sticky top-24">
                    <div className="p-3">
                      <nav className="space-y-1">
                        {tabs.map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                              activeTab === tab.id
                                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg shadow-orange-500/25'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            <svg
                              className={`w-5 h-5 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                            </svg>
                            <span className="font-bold">{tab.label}</span>
                          </button>
                        ))}
                      </nav>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-9">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {renderContent()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}