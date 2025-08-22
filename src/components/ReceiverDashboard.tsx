import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { BloodGroup } from '@/lib/types';
import { 
  Heart, 
  MapPin, 
  Clock, 
  Send,
  AlertTriangle,
  CheckCircle,
  Users,
  Search
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const urgencyLevels = [
  { value: 'low', label: 'Low Priority', color: 'bg-secondary' },
  { value: 'medium', label: 'Medium Priority', color: 'bg-primary' },
  { value: 'high', label: 'High Priority', color: 'bg-warning' },
  { value: 'critical', label: 'Critical/Emergency', color: 'bg-destructive' }
];

export const ReceiverDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [activeRequest, setActiveRequest] = useState<any>(null);
  const [requestForm, setRequestForm] = useState({
    bloodGroup: user?.bloodGroup || '' as BloodGroup,
    urgency: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    location: user?.location.address || '',
    message: ''
  });

  if (!user) return null;

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newRequest = {
      id: `req_${Date.now()}`,
      receiverId: user.id,
      receiverName: user.name,
      bloodGroup: requestForm.bloodGroup,
      location: {
        lat: user.location.lat,
        lng: user.location.lng,
        address: requestForm.location
      },
      urgency: requestForm.urgency,
      message: requestForm.message,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    setActiveRequest(newRequest);
    
    toast({
      title: "Blood Request Sent!",
      description: `Your ${requestForm.bloodGroup} blood request has been sent to nearby donors.`,
    });

    // Reset form
    setRequestForm({
      bloodGroup: user.bloodGroup,
      urgency: 'medium',
      location: user.location.address,
      message: ''
    });
  };

  const handleCancelRequest = () => {
    setActiveRequest(null);
    toast({
      title: "Request Cancelled",
      description: "Your blood request has been cancelled.",
      variant: "destructive",
    });
  };

  const mockNearbyDonors = [
    { id: '1', name: 'John Doe', bloodGroup: 'O+', distance: 0.8, isAvailable: true },
    { id: '2', name: 'Sarah Wilson', bloodGroup: 'O+', distance: 1.2, isAvailable: true },
    { id: '3', name: 'Mike Johnson', bloodGroup: 'O-', distance: 2.1, isAvailable: false },
    { id: '4', name: 'Emily Davis', bloodGroup: 'A+', distance: 2.5, isAvailable: true },
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary-glow/5 rounded-xl p-6 border border-primary/10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Welcome, {user.name} 🩸
            </h1>
            <p className="text-muted-foreground mb-4">
              We're here to help you find the blood you need quickly and safely.
            </p>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-primary" />
                <span>Blood Type: <strong>{user.bloodGroup}</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{user.location.address}</span>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center mb-2">
              <Search className="w-8 h-8 text-primary-foreground" />
            </div>
            <Badge variant="secondary" className="text-xs">
              Blood Receiver
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Request Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Send className="w-5 h-5 text-primary" />
                <span>Request Blood</span>
              </CardTitle>
              <CardDescription>
                Fill out the form below to send a blood request to nearby donors
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!activeRequest ? (
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Required Blood Group</Label>
                    <Select 
                      value={requestForm.bloodGroup} 
                      onValueChange={(value: BloodGroup) => setRequestForm({...requestForm, bloodGroup: value})}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map((group) => (
                          <SelectItem key={group} value={group}>{group}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="urgency">Urgency Level</Label>
                    <Select 
                      value={requestForm.urgency} 
                      onValueChange={(value: any) => setRequestForm({...requestForm, urgency: value})}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {urgencyLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${level.color}`} />
                              <span>{level.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Location</span>
                    </Label>
                    <Input
                      id="location"
                      value={requestForm.location}
                      onChange={(e) => setRequestForm({...requestForm, location: e.target.value})}
                      placeholder="Enter hospital or location address"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message (Optional)</Label>
                    <Textarea
                      id="message"
                      value={requestForm.message}
                      onChange={(e) => setRequestForm({...requestForm, message: e.target.value})}
                      placeholder="Additional details about your requirement..."
                      rows={3}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Blood Request
                  </Button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-success" />
                      <span className="font-medium text-success">Request Active</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Your blood request is active and has been sent to nearby donors.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Blood Type:</span>
                      <Badge variant="secondary">{activeRequest.bloodGroup}</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Urgency:</span>
                      <Badge className={urgencyLevels.find(l => l.value === activeRequest.urgency)?.color}>
                        {urgencyLevels.find(l => l.value === activeRequest.urgency)?.label}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="text-right flex-1 ml-2">{activeRequest.location.address}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Requested:</span>
                      <span>{new Date(activeRequest.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <Button 
                    variant="destructive" 
                    onClick={handleCancelRequest}
                    className="w-full"
                  >
                    Cancel Request
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Request History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-primary" />
                <span>Request History</span>
              </CardTitle>
              <CardDescription>
                Your previous blood requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">No Previous Requests</h3>
                <p className="text-sm text-muted-foreground">
                  Your request history will appear here once you make your first request.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map and Donors */}
        <div className="space-y-6">
          {/* Nearby Donors Map */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Nearby Donors</span>
              </CardTitle>
              <CardDescription>
                Available blood donors in your area
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Mock Map */}
              <div className="w-full h-64 bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center mb-4">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Interactive Map</p>
                  <p className="text-xs text-muted-foreground">Showing donors near {user.location.address}</p>
                </div>
              </div>

              {/* Donors List */}
              <div className="space-y-2">
                <h4 className="font-medium text-foreground flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Available Donors ({mockNearbyDonors.filter(d => d.isAvailable).length})</span>
                </h4>
                
                {mockNearbyDonors.map((donor) => (
                  <div 
                    key={donor.id} 
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      donor.isAvailable ? 'bg-success/5 border-success/20' : 'bg-muted/30 border-muted'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${donor.isAvailable ? 'bg-success' : 'bg-muted-foreground'}`} />
                      <div>
                        <p className="font-medium text-foreground">{donor.name}</p>
                        <p className="text-sm text-muted-foreground">{donor.distance} km away</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={donor.isAvailable ? "default" : "secondary"}>
                        {donor.bloodGroup}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {donor.isAvailable ? 'Available' : 'Unavailable'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <span>Emergency Contacts</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Emergency Services</p>
                  <p className="text-sm text-muted-foreground">For critical situations</p>
                </div>
                <Button size="sm" variant="destructive">
                  Call 911
                </Button>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-primary/5 border border-primary/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Blood Bank Hotline</p>
                  <p className="text-sm text-muted-foreground">24/7 support</p>
                </div>
                <Button size="sm" variant="outline">
                  Call Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};