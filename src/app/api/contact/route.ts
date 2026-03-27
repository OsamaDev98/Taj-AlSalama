import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { fullName, phone, email, details } = data;

    // Validate that we have some data
    if (!fullName || !phone) {
      return NextResponse.json(
        { message: 'الرجاء إدخال الاسم ورقم الجوال على الأقل' },
        { status: 400 }
      );
    }

    // Configure the email transport using Gmail
    // To make this work, the user needs to provide their Gmail App Password in .env
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'osamatest334@gmail.com', // Sender email
        pass: process.env.EMAIL_PASS, // App Password
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER || 'osamatest334@gmail.com',
      to: 'osamatest334@gmail.com', // Receiver email
      subject: `رسالة جديدة من موقع تاج السلامة - ${fullName}`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0b2239; border-bottom: 2px solid #ed1b24; padding-bottom: 10px;">رسالة جديدة من موقع تاج السلامة</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; background-color: #f8f9fa; width: 30%;">الاسم بالكامل:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; background-color: #f8f9fa;">رقم الجوال:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; background-color: #f8f9fa;">البريد الإلكتروني:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${email || 'غير متوفر'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; background-color: #f8f9fa;">تفاصيل المشروع/الرسالة:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${details?.replace(/\n/g, '<br>') || 'لا يوجد رسالة'}</td>
            </tr>
          </table>
          
          <p style="margin-top: 30px; font-size: 12px; color: #666; text-align: center;">
            تم إرسال هذه الرسالة تلقائياً من نظام الإشعارات بموقع تاج السلامة.
          </p>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { message: 'حدث خطأ أثناء إرسال الرسالة. الرجاء المحاولة مرة أخرى لاحقاً.' },
      { status: 500 }
    );
  }
}
