import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Configure the Nodemailer transporter for Zoho SMTP
const transporter = nodemailer.createTransport({
  host: 'smtppro.zoho.com',
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.ZOHO_EMAIL,
    pass: process.env.ZOHO_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Mock response if credentials are not provided (for safe local testing)
    if (!process.env.ZOHO_EMAIL || !process.env.ZOHO_PASSWORD) {
      console.log('Mock newsletter subscription (No ZOHO_EMAIL/PASSWORD provided):', { email });
      await new Promise(resolve => setTimeout(resolve, 1000));
      return NextResponse.json({ success: true, message: 'Subscription successful (mock)' });
    }

    const mailOptions = {
      from: `GetContexted Website <${process.env.ZOHO_EMAIL}>`,
      to: 'info@getcontexted.com',
      replyTo: email,
      subject: `New Newsletter Subscription`,
      text: `You have a new newsletter subscriber: ${email}`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Subscription successful' });
  } catch (error: any) {
    console.error('Error subscribing to newsletter via Nodemailer:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
