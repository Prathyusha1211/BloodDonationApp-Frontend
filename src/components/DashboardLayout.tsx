import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, Heart, LogOut, Menu, User, MapPin, Calendar } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

interface DashboardLayoutProps {
  children: React.ReactNode;
  notifications?: number;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  notifications = 0 
}) => {
  const { user, logout, updateUser } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const switchRole = (newRole: 'donor' | 'receiver') => {
    updateUser({ role: newRole });
  };

  if (!user) return null;

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const isEligibleToDonate = () => {
    if (user.role !== 'donor' || !user.lastDonationDate) return true;
    
    const lastDonation = new Date(user.lastDonationDate);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    
    return lastDonation <= threeMonthsAgo;
  };

  const getNextEligibleDate = () => {
    if (!user.lastDonationDate) return null;
    
    const lastDonation = new Date(user.lastDonationDate);
    const nextEligible = new Date(lastDonation);
    nextEligible.setMonth(nextEligible.getMonth() + 3);
    
    return nextEligible.toLocaleDateString();
  };

  const HeaderContent = () => (
    <header className="bg-white border-b border-border shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">BloodBank</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                {user.role === 'donor' ? 'Donor Dashboard' : 'Receiver Dashboard'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Role Navigation */}
            <div className="flex items-center space-x-2 mr-4">
              <Button
                variant={user?.role === 'donor' ? 'default' : 'outline'}
                size="sm"
                onClick={() => switchRole('donor')}
                className="flex items-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Donor
              </Button>
              <Button
                variant={user?.role === 'receiver' ? 'default' : 'outline'}
                size="sm"
                onClick={() => switchRole('receiver')}
                className="flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Receiver
              </Button>
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center text-xs bg-primary">
                  {notifications}
                </Badge>
              )}
            </Button>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.profilePicture} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {getUserInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.bloodGroup} • {user.role}</p>
              </div>
            </div>

            <Button 
              variant="ghost" 
              size="sm" 
              onClick={logout}
              className="text-muted-foreground hover:text-destructive"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="space-y-6 mt-6">
                  {/* Role Navigation for Mobile */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Switch Role:</p>
                    <div className="flex space-x-2">
                      <Button
                        variant={user?.role === 'donor' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          switchRole('donor');
                          setIsMenuOpen(false);
                        }}
                        className="flex-1 flex items-center gap-2"
                      >
                        <Heart className="w-4 h-4" />
                        Donor
                      </Button>
                      <Button
                        variant={user?.role === 'receiver' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          switchRole('receiver');
                          setIsMenuOpen(false);
                        }}
                        className="flex-1 flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        Receiver
                      </Button>
                    </div>
                  </div>

                  {/* User Profile Card */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user.profilePicture} />
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {getUserInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {user.bloodGroup}
                            </Badge>
                            <Badge 
                              variant={user.role === 'donor' ? 'default' : 'outline'} 
                              className="text-xs"
                            >
                              {user.role}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* User Info */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{user.location.address}</span>
                    </div>
                    {user.role === 'donor' && (
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {user.lastDonationDate 
                            ? `Last donation: ${new Date(user.lastDonationDate).toLocaleDateString()}`
                            : 'No previous donations'
                          }
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Donor Eligibility Status */}
                  {user.role === 'donor' && (
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${isEligibleToDonate() ? 'bg-success' : 'bg-warning'}`} />
                          <span className="text-sm font-medium">
                            {isEligibleToDonate() ? 'Eligible to Donate' : 'Not Eligible'}
                          </span>
                        </div>
                        {!isEligibleToDonate() && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Next eligible date: {getNextEligibleDate()}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  )}

                  {/* Notifications */}
                  <Button variant="outline" className="w-full justify-start">
                    <Bell className="w-4 h-4 mr-2" />
                    Notifications
                    {notifications > 0 && (
                      <Badge className="ml-auto bg-primary">
                        {notifications}
                      </Badge>
                    )}
                  </Button>

                  {/* Logout */}
                  <Button 
                    variant="destructive" 
                    onClick={logout}
                    className="w-full justify-start"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-background">
      <HeaderContent />
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};