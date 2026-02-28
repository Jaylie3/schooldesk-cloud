'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TicketList } from '@/components/ticket-list';
import { TicketForm } from '@/components/ticket-form';
import { TicketDetail } from '@/components/ticket-detail';
import { Ticket } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog';
import { ThemeToggle } from '@/components/theme-toggle';

interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

export default function Home() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [stats, setStats] = useState<TicketStats>({ total: 0, open: 0, inProgress: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('/api/tickets')
      .then(res => res.json())
      .then(data => {
        setTickets(data.tickets ?? []);
      })
      .finally(() => setLoading(false));
  }, [refresh]);

  useEffect(() => {
    const s = {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in-progress').length,
      resolved: tickets.filter(t => t.status === 'resolved').length,
    };
    setStats(s);
  }, [tickets]);

  const handleSelectTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
  };

  const handleSuccess = () => {
    setRefresh(r => r + 1);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">SchoolDesk Cloud</h1>
            <p className="text-muted-foreground">IT support ticketing with auto-linked users, devices & licenses</p>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="text-2xl font-bold">
              {loading ? '…' : stats.total}
            </div>
            <div className="text-sm text-muted-foreground">Total Tickets</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-blue-500">
              {loading ? '…' : stats.open}
            </div>
            <div className="text-sm text-muted-foreground">Open</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-yellow-500">
              {loading ? '…' : stats.inProgress}
            </div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-green-500">
              {loading ? '…' : stats.resolved}
            </div>
            <div className="text-sm text-muted-foreground">Resolved</div>
          </Card>
        </div>

        <div className="mb-4">
          <Button onClick={() => setIsFormOpen(true)} className="cursor-pointer">+ New Ticket</Button>
        </div>

        <TicketList key={refresh} tickets={tickets} onSelectTicket={handleSelectTicket} />

        {/* form dialog */}
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Ticket</DialogTitle>
            </DialogHeader>
            <TicketForm
              onClose={() => setIsFormOpen(false)}
              onSuccess={() => {
                handleSuccess();
                setIsFormOpen(false);
              }}
            />
            <DialogFooter>
              <Button onClick={() => setIsFormOpen(false)} variant="outline">
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* detail dialog */}
        <Dialog open={!!selectedTicket} onOpenChange={(open) => {
          if (!open) setSelectedTicket(null);
        }}>
          <DialogContent>
            {selectedTicket && (
              <TicketDetail
                ticket={selectedTicket}
                onClose={() => setSelectedTicket(null)}
              />
            )}
            <DialogFooter>
              <Button onClick={() => setSelectedTicket(null)} variant="outline">
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
