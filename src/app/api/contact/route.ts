import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Configure the Nodemailer transporter for Zoho SMTP
const transporter = nodemailer.createTransport({
  host: 'smtppro.zoho.com',
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.ZOHO_EMAIL, // Your Zoho email address
    pass: process.env.ZOHO_PASSWORD, // Your Zoho app-specific password
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, role, message } = body;

    // Mock response if credentials are not provided (for safe local testing)
    if (!process.env.ZOHO_EMAIL || !process.env.ZOHO_PASSWORD) {
      console.log('Mock email sent (No ZOHO_EMAIL/PASSWORD provided):', { name, email, phone, role, message });
      await new Promise(resolve => setTimeout(resolve, 1000));
      return NextResponse.json({ success: true, message: 'Email sent successfully (mock)' });
    }

    const mailOptions = {
      from: `GetContexted Website <${process.env.ZOHO_EMAIL}>`, // Sender address must match Zoho auth email
      to: 'info@getcontexted.com',
      replyTo: email,
      subject: `New Contact Request: ${name} (${role})`,
      text: `
You have received a new contact request from the GetContexted website.

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Role: ${role}

Message:
${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Email sent successfully' });
  } catch (error: any) {
    console.error('Error sending email via Nodemailer:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
