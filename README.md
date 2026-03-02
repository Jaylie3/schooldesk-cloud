# schooldesk-cloud
Zendesk for public-school IT support workflows.

## Email Notifications

This project uses [Resend](https://resend.com) to send email notifications for status updates and other events.

### Setup
1. Install dependencies (already included):
   ```bash
   npm install resend
   ```
2. Add your Resend API key to your environment variables (e.g., `.env.local`):
   ```env
   RESEND_API_KEY=your_resend_api_key_here
   ```
3. Use the provided utility to send emails from your app logic.

---
