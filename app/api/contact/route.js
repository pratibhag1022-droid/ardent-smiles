import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, date, timeSlot, notes } = body;

    // 1. Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Please enter a valid patient name.' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid contact phone number.' },
        { status: 400 }
      );
    }

    if (!service || !date || !timeSlot) {
      return NextResponse.json(
        { error: 'Please select a treatment, date, and preferred time slot.' },
        { status: 400 }
      );
    }

    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    const receiverEmail = process.env.CLINIC_RECEIVER_EMAIL || process.env.SMTP_USER || 'ardentsmilesnerul@gmail.com';

    // 2. Setup Transporter
    const hasSmtpConfig = process.env.SMTP_USER && process.env.SMTP_PASS;

    let transporter;
    if (hasSmtpConfig) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 465,
        secure: process.env.SMTP_SECURE !== 'false',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // In development or when credentials are not yet configured in .env,
      // log clearly and use a json transport to prevent 500 runtime crashes
      console.warn(
        '[NODEMAILER NOTICE] SMTP credentials not set in environment. Set SMTP_USER and SMTP_PASS in .env.local to send live emails.'
      );
      transporter = nodemailer.createTransport({
        jsonTransport: true,
      });
    }

    // 3. Email to Clinic Front Desk
    const clinicEmailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #073B78 0%, #0A4FA3 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
    .badge { display: inline-block; background: #F5C542; color: #073B78; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 4px 12px; rounded: 9999px; border-radius: 20px; margin-bottom: 12px; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px; }
    .content { padding: 32px 28px; }
    .table-container { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; }
    .table-container tr { border-bottom: 1px solid #e2e8f0; }
    .table-container td { padding: 12px 8px; font-size: 14px; }
    .label-col { font-weight: 700; color: #475569; width: 38%; }
    .val-col { font-weight: 600; color: #0f172a; }
    .notes-box { background: #f8fafc; border-left: 4px solid #073B78; padding: 14px 16px; border-radius: 6px; font-size: 13px; line-height: 1.5; color: #334155; margin-top: 8px; }
    .actions { text-align: center; margin: 28px 0 16px; }
    .btn { display: inline-block; padding: 12px 24px; font-size: 14px; font-weight: 700; text-decoration: none; border-radius: 8px; margin: 6px 8px; }
    .btn-call { background: #073B78; color: #ffffff !important; }
    .btn-wa { background: #16a34a; color: #ffffff !important; }
    .footer { background: #f8fafc; padding: 20px 24px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">New Appointment Request</div>
      <h1>Ardent Smiles Dental Clinic</h1>
      <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Sector 6, Nerul, Navi Mumbai • +91 80975 92505</p>
    </div>
    <div class="content">
      <h2 style="font-size: 18px; margin: 0 0 12px; color: #073B78;">Patient Booking Details</h2>
      <table class="table-container">
        <tr>
          <td class="label-col">Patient Name:</td>
          <td class="val-col" style="font-size: 16px; color: #073B78;">${name}</td>
        </tr>
        <tr>
          <td class="label-col">Phone Number:</td>
          <td class="val-col"><a href="tel:${cleanPhone}" style="color: #073B78; text-decoration: none; font-weight: 700;">${phone}</a></td>
        </tr>
        ${email ? `
        <tr>
          <td class="label-col">Email Address:</td>
          <td class="val-col"><a href="mailto:${email}" style="color: #073B78; text-decoration: none;">${email}</a></td>
        </tr>` : ''}
        <tr>
          <td class="label-col">Requested Treatment:</td>
          <td class="val-col" style="color: #073B78; font-weight: 700;">${service}</td>
        </tr>
        <tr>
          <td class="label-col">Preferred Date:</td>
          <td class="val-col">${date}</td>
        </tr>
        <tr>
          <td class="label-col">Preferred Slot:</td>
          <td class="val-col">${timeSlot}</td>
        </tr>
        <tr>
          <td class="label-col">Submission Time:</td>
          <td class="val-col">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td>
        </tr>
      </table>

      <div style="font-weight: 700; font-size: 13px; color: #475569; margin-top: 16px;">Patient Notes & Symptoms:</div>
      <div class="notes-box">
        ${notes && notes.trim() ? notes.replace(/\n/g, '<br>') : '<em>No specific symptoms or notes provided.</em>'}
      </div>

      <div class="actions">
        <a href="tel:${cleanPhone}" class="btn btn-call">📞 Call Patient</a>
        <a href="https://wa.me/${cleanPhone.replace('+', '')}" class="btn btn-wa" target="_blank">💬 WhatsApp Patient</a>
      </div>
    </div>
    <div class="footer">
      This notification was automatically sent by the Ardent Smiles Website Appointment System.<br>
      Ardent Smiles Dental Clinic • Nerul, Navi Mumbai.
    </div>
  </div>
</body>
</html>
    `;

    const clinicMailOptions = {
      from: `"Ardent Smiles Booking" <${process.env.SMTP_FROM || process.env.SMTP_USER || 'no-reply@ardentsmiles.com'}>`,
      to: receiverEmail,
      replyTo: email || undefined,
      subject: `🦷 New Appointment Request: ${name} (${service})`,
      html: clinicEmailHtml,
      text: `New Dental Appointment Request\n\nPatient: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nTreatment: ${service}\nDate: ${date}\nTime Slot: ${timeSlot}\nNotes: ${notes || 'None'}\n\nSubmitted at: ${new Date().toISOString()}`,
    };

    const clinicInfo = await transporter.sendMail(clinicMailOptions);

    // 4. If patient provided email and real SMTP is configured, send a confirmation to the patient
    if (email && email.includes('@') && hasSmtpConfig) {
      try {
        const patientEmailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #073B78 0%, #0A4FA3 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
    .badge { display: inline-block; background: #F5C542; color: #073B78; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 4px 12px; border-radius: 20px; margin-bottom: 12px; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 800; }
    .content { padding: 32px 28px; }
    .highlight-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 16px; margin: 18px 0; text-align: center; }
    .detail-card { background: #f8fafc; border-radius: 10px; padding: 18px; margin: 20px 0; border: 1px solid #e2e8f0; }
    .detail-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #edf2f7; font-size: 14px; }
    .detail-row:last-child { border-bottom: none; }
    .btn { display: inline-block; background: #073B78; color: #ffffff !important; padding: 12px 28px; font-size: 14px; font-weight: 700; text-decoration: none; border-radius: 8px; margin-top: 16px; }
    .footer { background: #f8fafc; padding: 20px 24px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">Appointment Received</div>
      <h1>Ardent Smiles Dental Clinic</h1>
      <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Excellence in Precision & Artistry Dentistry</p>
    </div>
    <div class="content">
      <h2 style="font-size: 20px; color: #073B78; margin-top: 0;">Thank You, ${name}!</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #475569;">
        We have received your appointment request. Our front-desk team is reviewing the available schedule and will call or WhatsApp you at <strong>${phone}</strong> shortly to confirm your consultation timing.
      </p>

      <div class="detail-card">
        <h3 style="margin: 0 0 12px; font-size: 15px; color: #073B78;">Summary of Your Request:</h3>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Treatment:</strong> ${service}</p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Preferred Date:</strong> ${date}</p>
        <p style="margin: 4px 0; font-size: 14px;"><strong>Time Slot:</strong> ${timeSlot}</p>
      </div>

      <div class="highlight-box">
        <h4 style="margin: 0 0 6px; color: #166534; font-size: 15px;">Need Immediate Assistance or Emergency Care?</h4>
        <p style="margin: 0; font-size: 13px; color: #15803d;">You can call our clinic directly at <strong>+91 80975 92505</strong>.</p>
        <div style="margin-top: 12px;">
          <a href="tel:+918097592505" class="btn">Call Clinic Now</a>
        </div>
      </div>

      <div style="margin-top: 24px; font-size: 13px; color: #64748b;">
        <strong>Clinic Address:</strong><br>
        Sector 6, Nerul, Navi Mumbai, Maharashtra 400706<br>
        <strong>Clinic Hours:</strong> 9:00 AM – 9:00 PM (Open 7 Days)
      </div>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} Ardent Smiles Dental Clinic. All rights reserved.
    </div>
  </div>
</body>
</html>
        `;

        await transporter.sendMail({
          from: `"Ardent Smiles Dental Clinic" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
          to: email,
          subject: `Appointment Request Received: Ardent Smiles Dental Clinic`,
          html: patientEmailHtml,
        });
      } catch (err) {
        console.error('[PATIENT CONFIRMATION EMAIL FAILED]:', err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Appointment request submitted successfully!',
      messageId: clinicInfo.messageId || 'DEV_RECORDED',
    });
  } catch (error) {
    console.error('[CONTACT API ERROR]:', error);
    return NextResponse.json(
      { error: 'Failed to process appointment request. Please call +91 80975 92505 directly.' },
      { status: 500 }
    );
  }
}
