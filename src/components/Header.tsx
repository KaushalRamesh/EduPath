import React, { useState } from 'react';
import { Search, Menu, X, GraduationCap, Shield } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../lib/auth';
import { AdminLogin } from './AdminLogin';
import { Link } from 'react-router-dom';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogin: () => void;
  user?: {
    name: string;
    class: string;
    stream: string;
    location: string;
  };
  onSearch: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogin, user, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const { isAdmin } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <>
      <header className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-edu-blue to-edu-purple bg-clip-text text-transparent">
                  EduPath
                </span>
              </Link>

              <form onSubmit={handleSearch} className="hidden md:flex items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search colleges, courses, careers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-styled pl-10 w-80"
                  />
                </div>
              </form>
            </div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              {isAdmin ? (
                <Link
                  to="/admin"
                  className="hidden md:flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin</span>
                </Link>
              ) : (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="hidden md:flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin</span>
                </button>
              )}
              
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                {showMobileMenu ? (
                  <X className="w-6 h-6 text-foreground" />
                ) : (
                  <Menu className="w-6 h-6 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {showMobileMenu && (
            <div className="md:hidden pb-4 animate-fade-in">
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-styled pl-10"
                  />
                </div>
              </form>
              {!isLoggedIn && (
                <button
                  onClick={onLogin}
                  className="btn-primary w-full mb-2"
                >
                  Login
                </button>
              )}
              {isAdmin ? (
                <Link
                  to="/admin"
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin Dashboard</span>
                </Link>
              ) : (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin Login</span>
                </button>
              )}
            </div>
          )}
      </div>
    </header>
    
    {showAdminLogin && <AdminLogin onClose={() => setShowAdminLogin(false)} />}
    </>
  );
};
