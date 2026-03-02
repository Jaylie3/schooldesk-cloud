import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendStatusUpdateEmail({
  to,
  status,
  ticketId,
}: {
  to: string;
  status: string;
  ticketId: string;
}) {
  return resend.emails.send({
    from: 'no-reply@yourdomain.com',
    to,
    subject: `Status Update for Ticket #${ticketId}`,
    html: `<p>Your ticket <b>#${ticketId}</b> status has changed to <b>${status}</b>.</p>`
  });
}
