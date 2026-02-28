import { User, Device, License, Ticket } from '@/types';

export const users: User[] = [
  { id: 'u1', name: 'Delmarie Potgieter', email: 'delmarie@uthukela.edu.za', role: 'admin', school: 'BERGVILLE PRIMARY SCHOOL', devices: ['d1'], licenses: ['l1'] },
  { id: 'u2', name: 'Deidre Du Plessis', email: 'vandyk.deidre@gmail.com', role: 'teacher', school: 'BERGVILLE PRIMARY SCHOOL', devices: ['d2'] },
  { id: 'u3', name: 'Doreen Phindile Hlongwane', email: 'doreen@uthukela.edu.za', role: 'admin', school: 'ACTON HOMES PRIMARY SCHOOL', licenses: ['l2'] },
];

export const devices: Device[] = [
  { id: 'd1', type: 'laptop', model: 'Dell Latitude 5420', serialNumber: 'BPR-DL-001', assignedTo: 'u1', status: 'active' },
  { id: 'd2', type: 'chromebook', model: 'HP Chromebook 14', serialNumber: 'AHP-CB-002', assignedTo: 'u2', status: 'active' },
  { id: 'd3', type: 'laptop', model: 'Dell Latitude 5450', serialNumber: 'BPR-DL-003', status: 'repair' },
];

export const licenses: License[] = [
  { id: 'l1', product: 'Office 365 A3', type: 'Office365', assignedTo: 'u1', expiryDate: '2025-12-31' },
  { id: 'l2', product: 'Office 365 A5', type: 'Office365', assignedTo: 'u3', expiryDate: '2025-12-31' },
  { id: 'l3', product: 'Windows 11 Pro', type: 'Windows', expiryDate: '2026-06-30' },
];

export const tickets: Ticket[] = [
  {
    id: 't1',
    title: 'Office 365 login failing - Bergville Primary',
    description: 'Cannot access Office 365 / Teams on staff laptop. Email shows "Account locked or invalid credentials."',
    status: 'open',
    priority: 'high',
    category: 'license',
    userId: 'u1',
    deviceId: 'd1',
    createdAt: '2025-01-15T09:00:00Z',
    updatedAt: '2025-01-15T09:00:00Z',
  },
  {
    id: 't2',
    title: 'WiFi connectivity issue - Acton Homes Primary',
    description: 'Chromebook cannot connect to school WiFi network. Shows "Limited or No Connectivity" error.',
    status: 'in-progress',
    priority: 'high',
    category: 'network',
    userId: 'u2',
    deviceId: 'd2',
    createdAt: '2025-01-14T10:30:00Z',
    updatedAt: '2025-01-15T08:00:00Z',
  },
  {
    id: 't3',
    title: 'Dell Latitude screen cracked - repair request',
    description: 'Staff laptop screen damaged in classroom. Requires replacement or repair before can continue use.',
    status: 'resolved',
    priority: 'urgent',
    category: 'hardware',
    userId: 'u3',
    deviceId: 'd3',
    createdAt: '2025-01-10T14:00:00Z',
    updatedAt: '2025-01-14T16:00:00Z',
  },
];

export const getTicketStats = () => ({
  total: tickets.length,
  open: tickets.filter(t => t.status === 'open').length,
  inProgress: tickets.filter(t => t.status === 'in-progress').length,
  resolved: tickets.filter(t => t.status === 'resolved').length,
});
