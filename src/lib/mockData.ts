import { User, BloodRequest, DonationHistory, Notification } from './types';

export const mockUsers: User[] = [
  {
    id: '0',
    name: 'Mano',
    email: 'mano@gmail.com',
    phone: '+1234567888',
    bloodGroup: 'B+',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: 'New York, NY'
    },
    role: 'donor',
    lastDonationDate: '2024-05-15',
    isEligible: true,
    createdAt: '2024-01-01'
  },
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    bloodGroup: 'O+',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: 'New York, NY'
    },
    role: 'donor',
    lastDonationDate: '2024-06-15',
    isEligible: true,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1234567891',
    bloodGroup: 'A+',
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: 'Manhattan, NY'
    },
    role: 'receiver',
    createdAt: '2024-02-20'
  }
];

export const mockBloodRequests: BloodRequest[] = [
  {
    id: 'req1',
    receiverId: '2',
    receiverName: 'Jane Smith',
    bloodGroup: 'A+',
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: 'Manhattan Hospital, NY'
    },
    urgency: 'high',
    message: 'Urgent surgery needed',
    status: 'pending',
    createdAt: '2024-08-22T10:00:00Z'
  },
  {
    id: 'req2',
    receiverId: '3',
    receiverName: 'Bob Johnson',
    bloodGroup: 'O+',
    location: {
      lat: 40.7489,
      lng: -73.9857,
      address: 'NYC Medical Center'
    },
    urgency: 'medium',
    status: 'accepted',
    donorId: '1',
    donorName: 'John Doe',
    createdAt: '2024-08-21T15:30:00Z',
    acceptedAt: '2024-08-21T16:00:00Z'
  }
];

export const mockDonationHistory: DonationHistory[] = [
  {
    id: 'don1',
    donorId: '1',
    receiverId: '4',
    receiverName: 'Alice Williams',
    bloodGroup: 'O+',
    location: {
      lat: 40.7505,
      lng: -73.9934,
      address: 'St. Mary Hospital'
    },
    donatedAt: '2024-06-15T14:00:00Z'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'not1',
    userId: '1',
    title: 'New Blood Request',
    message: 'A+ blood needed urgently in Manhattan',
    type: 'blood_request',
    isRead: false,
    createdAt: '2024-08-22T10:00:00Z',
    requestId: 'req1'
  },
  {
    id: 'not2',
    userId: '2',
    title: 'Request Accepted',
    message: 'John Doe accepted your blood request',
    type: 'request_accepted',
    isRead: true,
    createdAt: '2024-08-21T16:00:00Z',
    requestId: 'req2'
  }
];

// Blood compatibility matrix
export const bloodCompatibility = {
  'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
  'O+': ['O+', 'A+', 'B+', 'AB+'],
  'A-': ['A-', 'A+', 'AB-', 'AB+'],
  'A+': ['A+', 'AB+'],
  'B-': ['B-', 'B+', 'AB-', 'AB+'],
  'B+': ['B+', 'AB+'],
  'AB-': ['AB-', 'AB+'],
  'AB+': ['AB+']
};