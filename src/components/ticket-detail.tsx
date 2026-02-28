import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Ticket } from '@/types';
import { users, devices, licenses } from '@/lib/data';

const statusColors = {
  open: 'bg-blue-500',
  'in-progress': 'bg-yellow-500',
  resolved: 'bg-green-500',
  closed: 'bg-gray-500',
};

const priorityColors = {
  low: 'bg-gray-400',
  medium: 'bg-blue-400',
  high: 'bg-orange-400',
  urgent: 'bg-red-500',
};

export function TicketDetail({ ticket, onClose }: { ticket: Ticket; onClose: () => void }) {
  const user = users.find(u => u.id === ticket.userId);
  const device = ticket.deviceId ? devices.find(d => d.id === ticket.deviceId) : null;
  const license = ticket.licenseId ? licenses.find(l => l.id === ticket.licenseId) : null;

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold">{ticket.title}</h2>
        <Button variant="outline" onClick={onClose}>Close</Button>
      </div>

      <div className="flex gap-2 mb-4">
        <Badge className={statusColors[ticket.status]}>{ticket.status}</Badge>
        <Badge className={priorityColors[ticket.priority]}>{ticket.priority}</Badge>
        <Badge variant="outline">{ticket.category}</Badge>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-1">Description</h3>
          <p className="text-muted-foreground">{ticket.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-1">User</h3>
            <p>{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <p className="text-sm text-muted-foreground">{user?.role} - {user?.school}</p>
          </div>

          {device && (
            <div>
              <h3 className="font-semibold mb-1">Device</h3>
              <p>{device.model}</p>
              <p className="text-sm text-muted-foreground">SN: {device.serialNumber}</p>
              <p className="text-sm text-muted-foreground">Status: {device.status}</p>
            </div>
          )}

          {license && (
            <div>
              <h3 className="font-semibold mb-1">License</h3>
              <p>{license.product}</p>
              <p className="text-sm text-muted-foreground">Type: {license.type}</p>
              <p className="text-sm text-muted-foreground">Expires: {license.expiryDate}</p>
            </div>
          )}
        </div>

        <div className="text-xs text-muted-foreground">
          {/* use a deterministic format so server/client markup will match */}
          <p>Created: {new Date(ticket.createdAt).toUTCString()}</p>
          <p>Updated: {new Date(ticket.updatedAt).toUTCString()}</p>
        </div>
      </div>
    </Card>
  );
}
