import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Recycle, Home, Upload, Info, Contact, Menu, X, LogIn, UserPlus, LogOut } from 'lucide-react';

const RoundNavbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  const { isAuthenticated, logout } = useAuth();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/detect', icon: Upload, label: 'Detect' },
    { path: '/about', icon: Info, label: 'About' },
    { path: '/contact', icon: Contact, label: 'Contact' }
  ];

  const authItems = isAuthenticated
    ? [{ path: '#', icon: LogOut, label: 'Logout', action: logout }]
    : [
        { path: '/login', icon: LogIn, label: 'Login' },
        { path: '/signup', icon: UserPlus, label: 'Sign Up' }
      ];

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <div className="glass-effect rounded-full px-6 py-3 shadow-medium backdrop-blur-md bg-white/10 border border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 mr-4">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center shadow-medium">
              <Recycle className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-neutral-800 text-lg">EcoDetect</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                      : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50 backdrop-blur-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {/* Auth Buttons */}
            {authItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return item.action ? (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                      : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50 backdrop-blur-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                      : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50 backdrop-blur-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full text-neutral-600 hover:text-primary-600 hover:bg-white/50 transition-all duration-200"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/20">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                        : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              {/* Mobile Auth Buttons */}
              {authItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return item.action ? (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                        : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-medium'
                        : 'text-neutral-600 hover:text-primary-600 hover:bg-white/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default RoundNavbar;
