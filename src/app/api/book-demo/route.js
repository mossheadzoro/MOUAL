import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, shopName, phone } = body;

    // Validate inputs
    if (!name || !email || !shopName) {
      return NextResponse.json(
        { message: 'Name, email, and shop name are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // Generate trial credentials
    const cleanUserSlug = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'user';
    const demoUsername = `${cleanUserSlug}@demo.moualerp.com`;
    const randomPin = Math.floor(1000 + Math.random() * 9000);
    const demoPassword = `MOUAL-GOLD-${randomPin}`;
    const portalUrl = process.env.DEMO_PORTAL_URL || 'https://demo.moualerp.com';
    const trialDays = 14;

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + trialDays);
    const formattedExpiry = expiryDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    // If a live ERP Backend is configured, register the lead directly into Neon
    const erpBackendUrl = process.env.ERP_BACKEND_URL;
    if (erpBackendUrl) {
      try {
        const erpRes = await fetch(`${erpBackendUrl.replace(/\/$/, '')}/api/demo/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, shopName, phone }),
        });

        const erpData = await erpRes.json().catch(() => ({}));

        if (erpRes.ok) {
          const payload = erpData.data || erpData.credentials || erpData;
          const rawPortalUrl = payload.loginUrl || payload.portalUrl || portalUrl;
          const resolvedPortalUrl = rawPortalUrl.startsWith('/')
            ? `${erpBackendUrl.replace(/\/$/, '')}${rawPortalUrl}`
            : rawPortalUrl;
          const rawExpiry = payload.trialExpiresAt || payload.expiresAt;
          const resolvedExpiry = rawExpiry
            ? new Date(rawExpiry).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })
            : formattedExpiry;

          return NextResponse.json({
            success: true,
            message: erpData.message || 'Demo credentials dispatched to your email!',
            emailSent: true,
            credentials: {
              portalUrl: resolvedPortalUrl,
              username: payload.email || payload.username || email,
              password: payload.password || payload.tempPassword || '(Sent via Email)',
              expiresAt: resolvedExpiry,
            },
          });
        }

        // Surface all non-OK errors instead of generating fake fallback credentials that don't exist in Neon
        return NextResponse.json(
          { message: erpData.message || erpData.error || `ERP backend error (${erpRes.status}). Demo account was not created.` },
          { status: erpRes.status || 502 }
        );
      } catch (backendErr) {
        console.error('ERP backend registration request failed:', backendErr);
        return NextResponse.json(
          { message: 'Could not reach the ERP backend to provision your demo account. Please try again.' },
          { status: 502 }
        );
      }
    }

    // Check Gmail SMTP environment variables
    const gmailUser = process.env.GMAIL_USER || 'moualerp@gmail.com';
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    let emailSent = false;
    let emailError = null;

    if (gmailPass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      // Luxury HTML Email Template
      const customerHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #050507; color: #ECEBE8; margin: 0; padding: 30px 10px; }
          .container { max-width: 600px; margin: 0 auto; background: #0E0E14; border: 1px solid #D4A853; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.8); }
          .header { background: radial-gradient(ellipse at center, #231C0E 0%, #0E0E14 100%); padding: 36px 20px; text-align: center; border-bottom: 1px solid rgba(212, 168, 83, 0.3); }
          .logo { font-size: 28px; letter-spacing: 0.25em; color: #D4A853; text-transform: uppercase; font-weight: 300; margin: 0; }
          .sub { color: rgba(255,255,255,0.7); font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; margin-top: 6px; }
          .content { padding: 32px 28px; line-height: 1.6; }
          .greeting { font-size: 18px; color: #FFFFFF; font-weight: 400; margin-bottom: 14px; }
          .creds-card { background: rgba(212, 168, 83, 0.08); border: 1px solid rgba(212, 168, 83, 0.35); border-radius: 12px; padding: 22px; margin: 24px 0; }
          .cred-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 14px; }
          .cred-row:last-child { border-bottom: none; }
          .cred-label { color: rgba(255,255,255,0.6); }
          .cred-val { color: #FFFFFF; font-weight: 600; }
          .cred-highlight { color: #D4A853; font-family: monospace; font-size: 16px; font-weight: bold; }
          .cta-btn { display: inline-block; background: linear-gradient(135deg, #D4A853 0%, #B8860B 100%); color: #050507 !important; padding: 14px 34px; text-decoration: none; border-radius: 30px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; font-size: 13px; margin: 20px 0; text-align: center; }
          .features { background: rgba(255,255,255,0.02); border-radius: 10px; padding: 18px; margin: 20px 0; font-size: 13px; color: rgba(255,255,255,0.8); }
          .footer { padding: 20px; text-align: center; font-size: 11px; color: rgba(255,255,255,0.4); border-top: 1px solid rgba(255,255,255,0.06); }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 class="logo">MOUAL</h1>
            <div class="sub">Next-Gen AI Jewellery ERP</div>
          </div>
          <div class="content">
            <div class="greeting">Dear ${name},</div>
            <p style="color: rgba(255,255,255,0.8); font-size: 14px;">
              Welcome to the future of jewellery management. Your dedicated <strong>14-Day Full-Access Demo Account</strong> for <strong>${shopName}</strong> has been provisioned.
            </p>
            
            <div class="creds-card">
              <div style="font-size: 12px; letter-spacing: 0.18em; color: #D4A853; text-transform: uppercase; font-weight: bold; margin-bottom: 12px;">
                Your Demo Trial Credentials
              </div>
              <div class="cred-row">
                <span class="cred-label">Login Portal:</span>
                <span class="cred-val"><a href="${portalUrl}" style="color: #D4A853; text-decoration: none;">${portalUrl}</a></span>
              </div>
              <div class="cred-row">
                <span class="cred-label">Demo Email:</span>
                <span class="cred-val">${demoUsername}</span>
              </div>
              <div class="cred-row">
                <span class="cred-label">Temporary Password:</span>
                <span class="cred-highlight">${demoPassword}</span>
              </div>
              <div class="cred-row">
                <span class="cred-label">Trial Duration:</span>
                <span class="cred-val" style="color: #4ade80;">14 Days (Expires: ${formattedExpiry})</span>
              </div>
            </div>

            <div style="text-align: center;">
              <a href="${portalUrl}" class="cta-btn">Access Demo Portal Now &rarr;</a>
            </div>

            <div class="features">
              <strong style="color: #D4A853; display: block; margin-bottom: 8px;">What's Included in Your Demo:</strong>
              &bull; <strong>Real-time RFID Tracking:</strong> Instant tray-level inventory counts<br/>
              &bull; <strong>Intelligent Billing & Invoicing:</strong> Automated purity, making charge & GST calculations<br/>
              &bull; <strong>Multi-Branch Sync:</strong> Inter-branch stock transfers and live reconciliation<br/>
              &bull; <strong>Old Gold / Metal Exchange:</strong> Automated melt-loss, purity valuation ledger
            </div>

            <p style="color: rgba(255,255,255,0.7); font-size: 13px;">
              Need assistance or want a guided walk-through with a specialist? Reply directly to this email at <a href="mailto:moualerp@gmail.com" style="color: #D4A853;">moualerp@gmail.com</a>.
            </p>
          </div>
          <div class="footer">
            &copy; ${new Date().getFullYear()} Moual ERP &bull; India's First AI Jewellery ERP<br/>
            Sent securely from moualerp@gmail.com
          </div>
        </div>
      </body>
      </html>
      `;

      // Dispatch to user
      await transporter.sendMail({
        from: `"Moual Jewellery ERP" <${gmailUser}>`,
        to: email,
        subject: `Your MOUAL ERP Demo Credentials [${shopName}]`,
        html: customerHtml,
      });

      // Internal lead alert to moualerp@gmail.com
      await transporter.sendMail({
        from: `"Moual Demo Alert" <${gmailUser}>`,
        to: 'moualerp@gmail.com',
        subject: `New Demo Booking: ${name} (${shopName})`,
        text: `New demo request received:\n\nName: ${name}\nEmail: ${email}\nShop: ${shopName}\nPhone: ${phone || 'N/A'}\nCredentials Generated: ${demoUsername} / ${demoPassword}\nExpires: ${formattedExpiry}`,
      });

      emailSent = true;
    } else {
      // In development or when GMAIL_APP_PASSWORD is not set yet
      console.warn('GMAIL_APP_PASSWORD not set in environment. Demo credentials logged for testing:');
      console.log({
        to: email,
        shop: shopName,
        username: demoUsername,
        password: demoPassword,
        portalUrl,
        expires: formattedExpiry,
      });
    }

    return NextResponse.json({
      success: true,
      message: emailSent
        ? 'Demo credentials have been dispatched to your email!'
        : 'Demo credentials generated successfully (Check console or setup GMAIL_APP_PASSWORD).',
      emailSent,
      credentials: {
        portalUrl,
        username: demoUsername,
        password: demoPassword,
        expiresAt: formattedExpiry,
      },
    });
  } catch (error) {
    console.error('Error in /api/book-demo:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred while booking the demo.', error: error.message },
      { status: 500 }
    );
  }
}
