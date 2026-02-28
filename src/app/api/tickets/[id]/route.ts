import { NextResponse } from 'next/server';
import { tickets } from '@/lib/data';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { status } = await request.json();
  const ticket = tickets.find(t => t.id === params.id);
  
  if (!ticket) {
    return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
  }
  
  ticket.status = status;
  ticket.updatedAt = new Date().toISOString();
  
  return NextResponse.json(ticket);
}
