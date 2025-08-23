import React, { useState } from 'react';
import { AuthForm } from '@/components/AuthForm';
import { DashboardLayout } from '@/components/DashboardLayout';
import { DonorDashboard } from '@/components/DonorDashboard';
import { ReceiverDashboard } from '@/components/ReceiverDashboard';
import { RoleSelection } from '@/components/RoleSelection';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading BloodBank...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary-glow/5 p-4">
        <AuthForm 
          mode={authMode} 
          onToggleMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} 
        />
      </div>
    );
  }

  // Show role selection if user hasn't selected a role yet
  if (!user.role) {
    return <RoleSelection />;
  }

  return (
    <DashboardLayout>
      {user.role === 'donor' ? <DonorDashboard /> : <ReceiverDashboard />}
    </DashboardLayout>
  );
};

const Index = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default Index;
