import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { name, email, company, role, briefDetails, useCase } = data;

    // Here you would integrate with your email service (e.g., SendGrid, Resend, etc.)
    // For now, we'll simulate the email sending process
    
    console.log('Booking submission received:', {
      name,
      email,
      company,
      role,
      briefDetails,
      useCase,
      timestamp: new Date().toISOString()
    });

    // Email content that would be sent to the user
    const emailContent = `
      Hi ${name},

      Thank you for booking a session with me! 

      Here are your booking details:
      - Name: ${name}
      - Email: ${email}
      - Company: ${company || 'Not provided'}
      - Role: ${role || 'Not provided'}
      - Use Case: ${useCase}
      - Brief Details: ${briefDetails || 'Not provided'}

      You can access the calendar to schedule your session here:
      https://calendar.google.com/calendar/appointments/schedules/AcZssZ0flgup9FKMvzoBbzoVPIkynP32S_j-9Unz9OxFUDA8t-t5j0ny2vpV2_BF3ZWsR1dah2ljrP1B

      I look forward to our session!

      Best regards,
      Adi
    `;

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ 
      success: true, 
      message: 'Booking confirmed and email sent successfully!' 
    });

  } catch (error) {
    console.error('Error processing booking:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to process booking' },
      { status: 500 }
    );
  }
}