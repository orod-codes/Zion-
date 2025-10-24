import React from "react";
import GridShape from "../../components/common/GridShape";
import { Link } from "react-router";
import ThemeTogglerTwo from "../../components/common/ThemeTogglerTwo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative flex flex-col w-full h-screen lg:flex-row">
        {/* Left side - Form content */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
          {children}
        </div>
        
        {/* Right side - Branding card - Full screen on large devices */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 items-center justify-center relative z-10">
          <div className="relative flex items-center justify-center w-full h-full">
            {/* <!-- ===== Common Grid Shape Start ===== --> */}
            <GridShape />
            <div className="flex flex-col items-center max-w-md xl:max-w-lg relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 xl:p-12 shadow-2xl border border-white/20">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
              <div className="relative z-10 text-center">
                <Link to="/" className="block mb-8">
                  <div className="w-20 h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl xl:text-4xl">🌾</span>
                  </div>
                  <h1 className="text-3xl xl:text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    FMS Ethiopia
                  </h1>
                </Link>
                <p className="text-gray-600 dark:text-gray-300 text-xl xl:text-2xl mb-4">
                  Modern Farming Management System
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-base xl:text-lg">
                  Empowering agricultural communities with technology
                </p>
                
                {/* Additional features showcase */}
                <div className="mt-8 grid grid-cols-2 gap-4 xl:gap-6">
                  <div className="flex flex-col items-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-xl flex items-center justify-center mb-3">
                      <span className="text-xl">🌱</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm xl:text-base">Smart Farming</h3>
                    <p className="text-xs xl:text-sm text-gray-500 dark:text-gray-400 text-center">AI-powered insights</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-xl flex items-center justify-center mb-3">
                      <span className="text-xl">📊</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm xl:text-base">Analytics</h3>
                    <p className="text-xs xl:text-sm text-gray-500 dark:text-gray-400 text-center">Real-time data</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-xl flex items-center justify-center mb-3">
                      <span className="text-xl">🤝</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm xl:text-base">Community</h3>
                    <p className="text-xs xl:text-sm text-gray-500 dark:text-gray-400 text-center">Connect farmers</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 bg-white/50 dark:bg-gray-700/50 rounded-2xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900 rounded-xl flex items-center justify-center mb-3">
                      <span className="text-xl">💰</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm xl:text-base">Finance</h3>
                    <p className="text-xs xl:text-sm text-gray-500 dark:text-gray-400 text-center">Easy payments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Theme toggle - positioned for mobile and desktop */}
        <div className="fixed z-50 bottom-4 right-4 sm:bottom-6 sm:right-6">
          <ThemeTogglerTwo />
        </div>
      </div>
    </div>
  );
}
