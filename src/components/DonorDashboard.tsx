import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { mockBloodRequests, mockDonationHistory } from '@/lib/mockData';
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  User
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [pendingRequests] = useState(mockBloodRequests.filter(req => req.status === 'pending'));
  const [donationHistory] = useState(mockDonationHistory.filter(don => don.donorId === user?.id));

  if (!user) return null;

  const isEligibleToDonate = () => {
    if (!user.lastDonationDate) return true;
    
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

  const handleAcceptRequest = (requestId: string) => {
    toast({
      title: "Request Accepted!",
      description: "You've accepted the blood donation request. The receiver has been notified.",
    });
  };

  const handleDeclineRequest = (requestId: string) => {
    toast({
      title: "Request Declined",
      description: "You've declined the blood donation request.",
      variant: "destructive",
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-primary text-primary-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const eligible = isEligibleToDonate();

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary-glow/5 rounded-xl p-6 border border-primary/10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Welcome back, {user.name}! 🩸
            </h1>
            <p className="text-muted-foreground mb-4">
              Thank you for being a lifesaver. Your blood type {user.bloodGroup} can help save lives.
            </p>
            
            {/* Eligibility Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${eligible ? 'bg-success' : 'bg-warning'}`} />
              <span className={`text-sm font-medium ${eligible ? 'text-success' : 'text-warning'}`}>
                {eligible ? 'Eligible to Donate' : 'Not Currently Eligible'}
              </span>
            </div>
            {!eligible && (
              <p className="text-xs text-muted-foreground mt-1">
                Next eligible date: {getNextEligibleDate()}
              </p>
            )}
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mb-2">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <Badge variant="secondary" className="text-xs">
              {user.bloodGroup} Donor
            </Badge>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{donationHistory.length}</p>
                <p className="text-sm text-muted-foreground">Total Donations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{donationHistory.length * 3}</p>
                <p className="text-sm text-muted-foreground">Lives Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{pendingRequests.length}</p>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Blood Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            <span>Blood Requests Near You</span>
          </CardTitle>
          <CardDescription>
            {eligible 
              ? "Here are blood requests that match your blood type and location"
              : "You are currently not eligible to donate. Requests will show when you're eligible."
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pendingRequests.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">No Active Requests</h3>
              <p className="text-sm text-muted-foreground">
                There are currently no blood requests matching your profile. We'll notify you when someone needs your help.
              </p>
            </div>
          ) : (
            pendingRequests.map((request) => (
              <Card key={request.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium text-foreground">{request.receiverName}</span>
                        <Badge className={getUrgencyColor(request.urgency)}>
                          {request.urgency.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">
                          {request.bloodGroup}
                        </Badge>
                      </div>
                      
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{request.location.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(request.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                      
                      {request.message && (
                        <p className="mt-2 text-sm text-foreground bg-muted/50 p-2 rounded">
                          "{request.message}"
                        </p>
                      )}
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <Button
                        size="sm"
                        onClick={() => handleAcceptRequest(request.id)}
                        disabled={!eligible}
                        className="bg-success hover:bg-success/90 text-success-foreground"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeclineRequest(request.id)}
                        className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Decline
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>

      {/* Donation History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span>Your Donation History</span>
          </CardTitle>
          <CardDescription>
            Track your life-saving contributions over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          {donationHistory.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">No Donations Yet</h3>
              <p className="text-sm text-muted-foreground">
                Your donation history will appear here once you make your first donation.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {donationHistory.map((donation) => (
                <div key={donation.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                      <Heart className="w-4 h-4 text-success" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{donation.receiverName}</p>
                      <p className="text-sm text-muted-foreground">{donation.location.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary">{donation.bloodGroup}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {new Date(donation.donatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};