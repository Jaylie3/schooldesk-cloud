import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "Lindokuhlenkosinathijali@gmail.com";

// Create a transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendTicketCreatedEmail(ticketData: any) {
  try {
    const emailContent = `
      <h2 style="color: #14b8a6;">New Ticket Created - SchoolDesk Cloud</h2>
      <p><strong>Ticket ID:</strong> ${ticketData.id}</p>
      <p><strong>Title:</strong> ${ticketData.title}</p>
      <p><strong>Description:</strong> ${ticketData.description}</p>
      <p><strong>Priority:</strong> <span style="color: ${getPriorityColor(ticketData.priority)}; font-weight: bold;">${ticketData.priority.toUpperCase()}</span></p>
      <p><strong>Category:</strong> ${ticketData.category}</p>
      <p><strong>Status:</strong> ${ticketData.status}</p>
      <p><strong>Requester Email:</strong> ${ticketData.userEmail || 'Not provided'}</p>
      <p><strong>Created:</strong> ${new Date(ticketData.createdAt).toLocaleString()}</p>
      <hr style="border: none; border-top: 2px solid #14b8a6;"/>
      <p>Log in to <a href="http://localhost:3004" style="color: #14b8a6;">SchoolDesk Cloud</a> to view and respond to this ticket.</p>
    `;

    // Check if email credentials are set
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log("📧 Email credentials not configured. Ticket details logged:");
      console.log("Recipient: ", RECIPIENT_EMAIL);
      console.log("Ticket:", ticketData);
      return { 
        success: false, 
        message: "Email not sent - credentials not configured. Check .env.local",
        ticketData 
      };
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: RECIPIENT_EMAIL,
      subject: `SchoolDesk: New Ticket ${ticketData.id} - ${ticketData.title}`,
      html: emailContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully:", info.response);
    console.log("📧 Sent to:", RECIPIENT_EMAIL);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Failed to send ticket email:", error);
    return { success: false, error: String(error) };
  }
}

function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    low: "#6B7280",
    medium: "#3B82F6",
    high: "#F97316",
    urgent: "#EF4444",
  };
  return colors[priority] || "#6B7280";
}
