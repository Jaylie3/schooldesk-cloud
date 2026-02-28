"use client";

import { useState } from 'react';
import { Ticket, TicketStatus } from '@/types';
import { users, devices, licenses } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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

export function TicketList({ tickets, onSelectTicket }: { tickets: Ticket[]; onSelectTicket: (ticket: Ticket) => void }) {
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all');

  const filteredTickets = filter === 'all' ? tickets : tickets.filter(t => t.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['all', 'open', 'in-progress', 'resolved'] as const).map(status => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(status)}
          >
            {status}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTickets.map(ticket => {
          const user = users.find(u => u.id === ticket.userId);
          const device = ticket.deviceId ? devices.find(d => d.id === ticket.deviceId) : null;
          const license = ticket.licenseId ? licenses.find(l => l.id === ticket.licenseId) : null;

          return (
            <Card
              key={ticket.id}
              className="p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => onSelectTicket(ticket)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{ticket.title}</h3>
                    <Badge className={statusColors[ticket.status]}>{ticket.status}</Badge>
                    <Badge className={priorityColors[ticket.priority]}>{ticket.priority}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{ticket.description}</p>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>👤 {user?.name}</span>
                    {device && <span>💻 {device.model}</span>}
                    {license && <span>📄 {license.product}</span>}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
