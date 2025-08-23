import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card 
            className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 hover:border-primary"
            onClick={() => handleRoleSelect('donor')}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold text-foreground">Blood Donor</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Donate blood and help save lives in your community
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                <li>• Receive notifications for blood requests</li>
                <li>• Track your donation history</li>
                <li>• Find nearby donation centers</li>
                <li>• Help patients in emergency situations</li>
              </ul>
              <Button 
                className="w-full bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary"
                onClick={() => handleRoleSelect('donor')}
              >
                I Want to Donate
              </Button>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 hover:border-primary"
            onClick={() => handleRoleSelect('receiver')}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-secondary-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold text-foreground">Blood Receiver</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Request blood for yourself or loved ones when needed
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                <li>• Submit urgent blood requests</li>
                <li>• Find nearby eligible donors</li>
                <li>• Track request status in real-time</li>
                <li>• Connect directly with donors</li>
              </ul>
              <Button 
                variant="secondary"
                className="w-full"
                onClick={() => handleRoleSelect('receiver')}
              >
                I Need Blood
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};