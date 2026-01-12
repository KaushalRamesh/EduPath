import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { Shield, LogOut, GraduationCap, Brain, TrendingUp, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CollegeManagement } from './admin/CollegeManagement';
import { AptitudeManagement } from './admin/AptitudeManagement';
import { CareerPathManagement } from './admin/CareerPathManagement';
import TimelineManagement from './admin/TimelineManagement';

export const AdminDashboard: React.FC = () => {
  const { user, signOut, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('colleges');
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full text-center">
          <div className="bg-red-100 dark:bg-red-900 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Shield className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-gray-600 dark:text-gray-400">
            You need admin privileges to access this dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => navigate('/')}
                variant="secondary"
                className="flex items-center space-x-2"
              >
                <span>Back to User</span>
              </Button>
              <Button
                onClick={() => signOut()}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Content Management
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage colleges, aptitude questions, and career paths
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="colleges" className="flex items-center space-x-2">
              <GraduationCap className="w-4 h-4" />
              <span>Colleges</span>
            </TabsTrigger>
            <TabsTrigger value="questions" className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>Questions</span>
            </TabsTrigger>
            <TabsTrigger value="careers" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Career Paths</span>
            </TabsTrigger>
            <TabsTrigger value="timeline" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Timeline</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="colleges" className="space-y-4">
            <CollegeManagement />
          </TabsContent>

          <TabsContent value="questions" className="space-y-4">
            <AptitudeManagement />
          </TabsContent>

          <TabsContent value="careers" className="space-y-4">
            <CareerPathManagement />
          </TabsContent>

          <TabsContent value="timeline" className="space-y-4">
            <TimelineManagement />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};
