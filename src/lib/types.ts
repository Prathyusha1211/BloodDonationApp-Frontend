export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: BloodGroup;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  profilePicture?: string;
  role?: 'donor' | 'receiver';
  lastDonationDate?: string;
  isEligible?: boolean;
  createdAt: string;
}

export interface BloodRequest {
  id: string;
  receiverId: string;
  receiverName: string;
  bloodGroup: BloodGroup;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  urgency: 'low' | 'medium' | 'high' | 'critical';
  message?: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  donorId?: string;
  donorName?: string;
  createdAt: string;
  acceptedAt?: string;
}

export interface DonationHistory {
  id: string;
  donorId: string;
  receiverId: string;
  receiverName: string;
  bloodGroup: BloodGroup;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  donatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'blood_request' | 'request_accepted' | 'request_cancelled' | 'reminder';
  isRead: boolean;
  createdAt: string;
  requestId?: string;
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface MapLocation {
  lat: number;
  lng: number;
  address: string;
}