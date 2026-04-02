import React, { ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  showFloatingTools?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showFloatingTools = true }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-6 pb-12">
        {children}
      </main>
      
      {/* Floating Widget (Trial Placement) */}
      {showFloatingTools && (
        <>
          <div className="fixed right-6 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4">
              <div className="bg-white p-2 rounded-lg shadow-lg relative cursor-pointer group">
                 <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">14</div>
                 <div className="text-xs font-medium text-gray-700 writing-vertical-rl py-2 px-1">试题篮</div>
              </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Layout;
