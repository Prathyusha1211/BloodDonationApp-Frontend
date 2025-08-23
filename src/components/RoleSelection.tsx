import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export const RoleSelection = () => {
  const { updateUser } = useAuth();

  const handleRoleSelect = (role: 'donor' | 'receiver') => {
    updateUser({ role });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary-glow/5 p-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Choose Your Role</h1>
          <p className="text-muted-foreground">How would you like to help save lives today?</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card 
            className="cursor-pointer transition-all hover:scale-105 hover:shadow-xl border-2 hover:border-primary group bg-gradient-to-br from-primary/5 to-primary-glow/10"
            onClick={() => handleRoleSelect('donor')}
          >
            <CardContent className="p-8 text-center">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Blood Donor</h3>
              <p className="text-muted-foreground mb-6">
                Donate blood and help save lives in your community
              </p>
              <ul className="text-sm text-muted-foreground space-y-3">
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Receive notifications for blood requests
                </li>
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Track your donation history
                </li>
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Help patients in emergency situations
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all hover:scale-105 hover:shadow-xl border-2 hover:border-secondary group bg-gradient-to-br from-secondary/5 to-secondary/10"
            onClick={() => handleRoleSelect('receiver')}
          >
            <CardContent className="p-8 text-center">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-10 h-10 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Blood Receiver</h3>
              <p className="text-muted-foreground mb-6">
                Request blood for yourself or loved ones when needed
              </p>
              <ul className="text-sm text-muted-foreground space-y-3">
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Submit urgent blood requests
                </li>
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Find nearby eligible donors
                </li>
                <li className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  Track request status in real-time
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};