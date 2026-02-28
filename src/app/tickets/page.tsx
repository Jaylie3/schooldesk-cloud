import { tickets } from '@/lib/data';
import { TicketList } from '@/components/ticket-list';

export default function TicketsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tickets</h1>
      <TicketList tickets={tickets} onSelectTicket={() => {}} />
    </div>
  );
}
