export type TicketStatus = 'open' | 'in-progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketCategory = 'hardware' | 'software' | 'network' | 'account' | 'license' | 'other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'staff' | 'admin';
  school: string;
  devices?: string[];
  licenses?: string[];
}

export interface Device {
  id: string;
  type: 'laptop' | 'desktop' | 'tablet' | 'chromebook';
  model: string;
  serialNumber: string;
  assignedTo?: string;
  status: 'active' | 'repair' | 'retired';
}

export interface License {
  id: string;
  product: string;
  type: 'Office365' | 'Windows' | 'Adobe' | 'Other';
  assignedTo?: string;
  expiryDate: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  userId: string;
  deviceId?: string;
  licenseId?: string;
  createdAt: string;
  updatedAt: string;
}
