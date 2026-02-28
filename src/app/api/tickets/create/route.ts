import { NextResponse } from 'next/server';
import { tickets } from '@/lib/data';
import { sendTicketCreatedEmail } from '@/utils/email';

export async function POST(request: Request) {
  let body: any;
  try {
    body = await request.json();
  } catch (err) {
    console.error('Failed to parse request body as JSON', err);
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // basic validation – require at least title, description and userId
  const { title, description, userId } = body || {};
  if (!title || !description || !userId) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const newTicket = {
    id: `t${tickets.length + 1}`,
    ...body,
    status: 'open',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tickets.push(newTicket);

  // Send email notification
  await sendTicketCreatedEmail(newTicket);

  return NextResponse.json(newTicket, { status: 201 });
}
