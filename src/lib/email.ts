import nodemailer from "nodemailer";

const smtpEmail = process.env.SMTP_EMAIL;
const smtpPassword = process.env.SMTP_PASSWORD;
const fromName = process.env.SMTP_FROM_NAME || "NexLeadership Community";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use SSL
  auth: {
    user: smtpEmail,
    pass: smtpPassword,
  },
});

export async function sendBookEmail(to: string, bookTitle: string, readUrl: string) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: to,
    subject: `Your Book is Here: ${bookTitle}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14;">Thank you for your purchase!</h2>
        <p>You have successfully purchased the digital e-book: <strong>${bookTitle}</strong>.</p>
        <p>You can read your book using the link below. Note: Access is limited to a single device.</p>
        <div style="margin: 30px 0; text-align: center;">
          <a href="${readUrl}" style="background-color: #051a14; color: white; padding: 15px 30px; text-decoration: none; border-radius: 50px; font-weight: bold; text-transform: uppercase; font-size: 14px;">Read Now</a>
        </div>
        <p style="color: #666; font-size: 14px;">If the button above doesn't work, you can copy and paste this link into your browser:</p>
        <p style="color: #051a14; font-size: 12px; word-break: break-all;">${readUrl}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}

export async function sendBookPreorderEmail(to: string, bookTitle: string, deliveryAddress: string) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: to,
    subject: `Preorder Confirmed: ${bookTitle} (Physical Copy)`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14;">Physical Hardcopy Preorder Confirmed!</h2>
        <p>Thank you for preordering the physical copy of <strong>${bookTitle}</strong>.</p>
        <p>Your order has been recorded and is currently being processed for the address provided below:</p>
        <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #051a14; border-radius: 4px;">
          <h4 style="margin: 0 0 5px 0; color: #051a14;">Delivery Address:</h4>
          <p style="margin: 0; color: #555;">${deliveryAddress || "Address on file"}</p>
        </div>
        <div style="margin: 20px 0; padding: 15px; background-color: #fff8e1; border: 1px solid #ffe082; border-radius: 6px; color: #5d4037;">
          <h4 style="margin: 0 0 5px 0; color: #e65100;">Important Notice Regarding Delivery:</h4>
          <p style="margin: 0; font-size: 14px; leading-height: 1.5;">
            Our representative will call you shortly to confirm how you will receive your physical copy. 
            <strong>Please note:</strong> Delivery charges are not included in the book purchase price; delivery costs will be paid by the recipient upon dispatch/arrival.
          </p>
        </div>
        <p style="color: #666; font-size: 14px;">If you have any questions, feel free to reply directly to this email.</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending preorder email:", error);
    return false;
  }
}

export async function sendEventRegistrationEmail(to: string, eventTitle: string, whatsappLink: string) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: to,
    subject: `Registration Confirmed: ${eventTitle}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14;">Congratulations!</h2>
        <p>You have successfully registered for <strong>${eventTitle}</strong>.</p>
        <p>We are excited to have you join us. Please click the button below to join our official WhatsApp group for all event updates, resources, and communication.</p>
        <div style="margin: 30px 0; text-align: center;">
          <a href="${whatsappLink}" style="background-color: #25D366; color: white; padding: 15px 30px; text-decoration: none; border-radius: 50px; font-weight: bold; text-transform: uppercase; font-size: 14px;">Join WhatsApp Group</a>
        </div>
        <p style="color: #666; font-size: 14px;">If the button above doesn't work, you can copy and paste this link into your browser:</p>
        <p style="color: #051a14; font-size: 12px; word-break: break-all;">${whatsappLink}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending event registration email:", error);
    return false;
  }
}

export interface MentorshipBookingEmailDetails {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  sessionType: string;
  amountNaira: number;
  date: string;
  time: string;
  date2?: string;
  time2?: string;
  notes?: string;
  reference: string;
}

const MENTORSHIP_ADMIN_EMAIL = "Adeniranjoseph32@gmail.com";
const BECOMING_LAGOS_ADMIN_EMAIL = "wisdomseriesofficial@gmail.com";

export const MASTERCLASS_DEFAULT_VENUE = {
  venueName: process.env.NEXT_PUBLIC_MASTERCLASS_VENUE_NAME || "SQUAD STUDIO",
  venueAddress:
    process.env.NEXT_PUBLIC_MASTERCLASS_VENUE_ADDRESS ||
    "2nd Floor, Rikaz Shopping Plaza, Salvation bus stop, Opebi, Ikeja, Lagos",
  mapsLink:
    process.env.NEXT_PUBLIC_MASTERCLASS_MAPS_LINK ||
    "https://maps.app.goo.gl/bfBHHYxngyijcZjN6",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatBookingDate(d: string): string {
  if (!d) return "Not specified";
  const parsed = new Date(d + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return d;
  return parsed.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function sendMentorshipAdminNotificationEmail(details: MentorshipBookingEmailDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const safeName = escapeHtml(details.clientName || "Unknown");
  const safeEmail = escapeHtml(details.clientEmail || "Not provided");
  const safePhone = escapeHtml(details.clientPhone || "Not provided");
  const safeSessionType = escapeHtml(details.sessionType);
  const safeDate1 = escapeHtml(formatBookingDate(details.date));
  const safeTime1 = escapeHtml(details.time || "Not specified");
  const safeDate2 = details.date2 ? escapeHtml(formatBookingDate(details.date2)) : "";
  const safeTime2 = details.time2 ? escapeHtml(details.time2) : "";
  const safeNotes = details.notes ? escapeHtml(details.notes) : "";
  const safeRef = escapeHtml(details.reference);

  const session2Html = safeDate2
    ? `
        <tr>
          <td style="padding: 8px 0; color: #666;">Session 2</td>
          <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right;">${safeDate2} at ${safeTime2} WAT</td>
        </tr>
      `
    : "";

  const notesHtml = safeNotes
    ? `
        <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #051a14; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #051a14;">Client Notes:</h4>
          <p style="margin: 0; color: #444; white-space: pre-wrap;">${safeNotes}</p>
        </div>
      `
    : "";

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: MENTORSHIP_ADMIN_EMAIL,
    replyTo: details.clientEmail || undefined,
    subject: `New 1-on-1 Mentorship Booking: ${details.clientName || "New Client"} (${details.sessionType})`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14; margin-top: 0;">New 1-on-1 Mentorship Booking</h2>
        <p style="color: #444;">A new mentorship session has been booked and paid for on the website.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Client Name</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Email</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Phone</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Package</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeSessionType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Session 1</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeDate1} at ${safeTime1} WAT</td>
          </tr>
          ${session2Html}
          <tr>
            <td style="padding: 8px 0; color: #666; border-top: 1px solid #f0f0f0;">Amount Paid</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-top: 1px solid #f0f0f0;">₦${details.amountNaira.toLocaleString()}.00</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Paystack Reference</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #444; text-align: right;">${safeRef}</td>
          </tr>
        </table>
        ${notesHtml}
        <hr style="border: 0; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending mentorship admin notification email:", error);
    return false;
  }
}

export async function sendMentorshipConfirmationEmail(details: MentorshipBookingEmailDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  if (!details.clientEmail) {
    return false;
  }

  const safeName = escapeHtml(details.clientName || "Valued Client");
  const safeSessionType = escapeHtml(details.sessionType);
  const safeDate1 = escapeHtml(formatBookingDate(details.date));
  const safeTime1 = escapeHtml(details.time || "Not specified");
  const safeDate2 = details.date2 ? escapeHtml(formatBookingDate(details.date2)) : "";
  const safeTime2 = details.time2 ? escapeHtml(details.time2) : "";
  const safeRef = escapeHtml(details.reference);

  const session2Html = safeDate2
    ? `
        <tr>
          <td style="padding: 8px 0; color: #666;">Session 2</td>
          <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right;">${safeDate2} at ${safeTime2} WAT</td>
        </tr>
      `
    : "";

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: details.clientEmail,
    subject: `Mentorship Booking Confirmed (${details.sessionType})`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14; margin-top: 0;">Your Mentorship Session is Confirmed!</h2>
        <p style="color: #444;">Hi <strong>${safeName}</strong>,</p>
        <p style="color: #444;">Thank you for booking a 1-on-1 mentorship session with NexLeadership Community. Here are your confirmed details:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Package</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeSessionType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Session 1</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeDate1} at ${safeTime1} WAT</td>
          </tr>
          ${session2Html}
          <tr>
            <td style="padding: 8px 0; color: #666; border-top: 1px solid #f0f0f0;">Amount Paid</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-top: 1px solid #f0f0f0;">₦${details.amountNaira.toLocaleString()}.00</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Reference</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #444; text-align: right;">${safeRef}</td>
          </tr>
        </table>
        <p style="color: #666; font-size: 14px;">Please keep your reference number for any follow-up queries.</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending mentorship confirmation email:", error);
    return false;
  }
}

export interface BecomingAbjRegistrationDetails {
  fullName: string;
  email: string;
  phone: string;
  expectations?: string;
  registrationId: string;
}

export async function sendBecomingAbjConfirmationEmail(details: BecomingAbjRegistrationDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  if (!details.email) return false;

  const safeName = escapeHtml(details.fullName);
  const safeRegId = escapeHtml(details.registrationId);
  const hasVenue = Boolean(
    MASTERCLASS_DEFAULT_VENUE.venueName && MASTERCLASS_DEFAULT_VENUE.venueAddress
  );
  const safeVenueName = escapeHtml(MASTERCLASS_DEFAULT_VENUE.venueName);
  const safeVenueAddress = escapeHtml(MASTERCLASS_DEFAULT_VENUE.venueAddress);
  const safeMapsLink =
    MASTERCLASS_DEFAULT_VENUE.mapsLink &&
    /^https?:\/\//i.test(MASTERCLASS_DEFAULT_VENUE.mapsLink.trim())
      ? MASTERCLASS_DEFAULT_VENUE.mapsLink.trim()
      : "";

  const venueRowsHtml = hasVenue
    ? `
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Venue</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #c4f849; text-align: right; border-bottom: 1px solid #0d3a30;">${safeVenueName}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Address</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">${safeVenueAddress}</td>
          </tr>
      `
    : `
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Venue</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">Lagos (Venue will be sent to registered participants)</td>
          </tr>
      `;

  const venueNoticeOrMapsHtml = hasVenue
    ? safeMapsLink
      ? `
        <div style="margin: 20px 0; text-align: center;">
          <a href="${escapeHtml(safeMapsLink)}" style="background-color: #c4f849; color: #04241e; padding: 14px 28px; text-decoration: none; font-weight: bold; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; display: inline-block;">
            Open Venue in Google Maps
          </a>
        </div>
      `
      : ""
    : `
        <div style="margin: 20px 0; padding: 14px 16px; background-color: #031915; border: 1px solid #0d3a30; border-radius: 6px;">
          <p style="margin: 0; color: #d6e4df; font-size: 13px; line-height: 1.6;">
            <strong style="color: #c4f849;">Venue Notice:</strong> The exact Lagos venue address and directions will be sent directly to all registered participants ahead of the event.
          </p>
        </div>
      `;

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: details.email,
    subject: "Seat Reserved: Physical Masterclass — Lagos (Dec 5, 2026)",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; background-color: #04241e; color: #f3f7f4; border-radius: 12px;">
        <div style="border-bottom: 2px solid #c4f849; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="color: #c4f849; margin: 0; font-size: 30px; letter-spacing: 2px; text-transform: uppercase;">PHYSICAL MASTERCLASS</h1>
          <p style="margin: 6px 0 0 0; color: #a7c4bc; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Lagos • With Joseph Adeniran</p>
        </div>

        <h2 style="color: #ffffff; margin-top: 0;">Your Seat is Confirmed, ${safeName}!</h2>
        <p style="color: #d6e4df; line-height: 1.6;">
          Thank you for registering for the <strong>Physical Masterclass</strong> in Lagos. We are excited to host you for a transformative in-person session.
        </p>

        <table style="width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px; background-color: #031915; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Event</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">Physical Masterclass (Lagos)</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Host</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">Joseph Adeniran</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Date</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #c4f849; text-align: right; border-bottom: 1px solid #0d3a30;">Saturday, 5th December, 2026</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Time</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">8:00 AM WAT</td>
          </tr>
          ${venueRowsHtml}
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Admission</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #c4f849; text-align: right; border-bottom: 1px solid #0d3a30;">FREE (Registered)</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8;">Registration ID</td>
            <td style="padding: 12px 16px; font-family: monospace; color: #d6e4df; text-align: right;">${safeRegId}</td>
          </tr>
        </table>

        ${venueNoticeOrMapsHtml}

        <div style="margin: 24px 0; padding: 16px; background-color: #07332a; border-left: 4px solid #c4f849; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #c4f849;">Support the Program</h4>
          <p style="margin: 0 0 8px 0; color: #d6e4df; font-size: 13px; line-height: 1.5;">
            Attendance is completely free. If you would like to support or partner with the Lagos Physical Masterclass, you can send your support to:
          </p>
          <p style="margin: 0; color: #ffffff; font-size: 13px; line-height: 1.6;">
            <strong>Account Name:</strong> Joseph Adeniran Oluwaseun<br/>
            <strong>Account Number:</strong> 2286624321<br/>
            <strong>Bank:</strong> United Bank of Africa (UBA)
          </p>
        </div>

        <p style="color: #8fb3a8; font-size: 13px; line-height: 1.6;">
          Please keep an eye on your inbox as we approach December 5th.
        </p>

        <hr style="border: 0; border-top: 1px solid #0d3a30; margin: 24px 0;">
        <p style="color: #6c9186; font-size: 12px; text-align: center; margin: 0;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending Becoming Abuja confirmation email:", error);
    return false;
  }
}

export async function sendBecomingAbjAdminNotificationEmail(details: BecomingAbjRegistrationDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const safeName = escapeHtml(details.fullName);
  const safeEmail = escapeHtml(details.email);
  const safePhone = escapeHtml(details.phone);
  const safeRegId = escapeHtml(details.registrationId);
  const safeExpectations = details.expectations ? escapeHtml(details.expectations) : "";

  const expectationsHtml = safeExpectations
    ? `
        <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #051a14; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #051a14;">Expectations / Notes:</h4>
          <p style="margin: 0; color: #444; white-space: pre-wrap;">${safeExpectations}</p>
        </div>
      `
    : "";

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: BECOMING_LAGOS_ADMIN_EMAIL,
    replyTo: details.email || undefined,
    subject: `New Physical Masterclass Registration: ${details.fullName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14; margin-top: 0;">New Registration — Physical Masterclass (Lagos)</h2>
        <p style="color: #444;">Someone just reserved a seat for the Physical Masterclass (Sat. 5th Dec, 2026 • 8:00 AM WAT).</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Full Name</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Email</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666; border-bottom: 1px solid #f0f0f0;">Phone / WhatsApp</td>
            <td style="padding: 8px 0; font-weight: bold; color: #051a14; text-align: right; border-bottom: 1px solid #f0f0f0;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Registration ID</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #444; text-align: right;">${safeRegId}</td>
          </tr>
        </table>
        ${expectationsHtml}
        <hr style="border: 0; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending Becoming Abuja admin notification email:", error);
    return false;
  }
}

export type MasterclassEmailType =
  | "venue"
  | "reminder"
  | "tonight"
  | "morning"
  | "thankyou";

export interface BecomingLagosVenueEmailDetails {
  to: string;
  fullName: string;
  venueName: string;
  venueAddress: string;
  mapsLink?: string;
  extraNote?: string;
  emailType?: MasterclassEmailType;
}

export async function sendBecomingLagosVenueEmail(details: BecomingLagosVenueEmailDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  if (!details.to) return false;

  const mode: Exclude<MasterclassEmailType, "thankyou"> =
    details.emailType && details.emailType !== "thankyou" ? details.emailType : "venue";
  const safeName = escapeHtml(details.fullName || "Participant");
  const safeVenueName = escapeHtml(details.venueName);
  const safeVenueAddress = escapeHtml(details.venueAddress);
  const safeExtraNote = details.extraNote ? escapeHtml(details.extraNote) : "";
  const safeMapsLink =
    details.mapsLink && /^https?:\/\//i.test(details.mapsLink.trim())
      ? details.mapsLink.trim()
      : "";

  const mapsButtonHtml = safeMapsLink
    ? `
        <div style="margin: 24px 0; text-align: center;">
          <a href="${escapeHtml(safeMapsLink)}" style="background-color: #c4f849; color: #04241e; padding: 14px 28px; text-decoration: none; font-weight: bold; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; display: inline-block;">
            Open Venue in Google Maps
          </a>
        </div>
      `
    : "";

  const extraNoteHtml = safeExtraNote
    ? `
        <div style="margin: 20px 0; padding: 14px 16px; background-color: #07332a; border-left: 4px solid #c4f849; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #c4f849;">Important Information</h4>
          <p style="margin: 0; color: #d6e4df; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">${safeExtraNote}</p>
        </div>
      `
    : "";

  const copyByMode: Record<
    Exclude<MasterclassEmailType, "thankyou">,
    {
      subject: string;
      headerSubline: string;
      greetingHeading: string;
      introParagraph: string;
      dateDisplay: string;
      closingParagraph: string;
    }
  > = {
    venue: {
      subject: "Venue Details: Physical Masterclass — Lagos (Sat. Dec 5, 8AM WAT)",
      headerSubline: "Venue Announcement • Lagos",
      greetingHeading: `Hi ${safeName}, here is the Venue!`,
      introParagraph: `We are excited to welcome you to the <strong>Physical Masterclass with Joseph Adeniran</strong> in Lagos. Below are the confirmed venue and event details:`,
      dateDisplay: "Saturday, 5th December, 2026",
      closingParagraph: `We recommend arriving 15–20 minutes early with a notebook and pen. See you there!`,
    },
    reminder: {
      subject: "Reminder: Physical Masterclass is TOMORROW! (Sat. Dec 5, 8AM WAT)",
      headerSubline: "Reminder &amp; Venue • Tomorrow at 8:00 AM WAT",
      greetingHeading: `Hi ${safeName}, see you TOMORROW!`,
      introParagraph: `This is a friendly reminder that the <strong>Physical Masterclass with Joseph Adeniran</strong> in Lagos is happening <strong>TOMORROW, Saturday, 5th December, 2026 at 8:00 AM WAT</strong>. Here are your venue and event details so you're all set:`,
      dateDisplay: "TOMORROW — Saturday, 5th December, 2026",
      closingParagraph: `We recommend arriving 15–20 minutes early with a notebook and pen. See you there!`,
    },
    tonight: {
      subject: "Final Reminder Tonight: Physical Masterclass Starts Tomorrow at 8AM!",
      headerSubline: "Evening Reminder • See You Tomorrow Morning",
      greetingHeading: `Good Evening ${safeName}, We're Ready for You Tomorrow!`,
      introParagraph: `As you wrap up your evening, here is a quick final reminder that the <strong>Physical Masterclass with Joseph Adeniran</strong> kicks off <strong>tomorrow morning — Saturday, 5th December, 2026 at 8:00 AM WAT</strong>. Here are the venue details for your morning trip:`,
      dateDisplay: "TOMORROW MORNING — Sat. 5th Dec, 2026",
      closingParagraph: `Plan your route tonight, get a good night's rest, and aim to arrive 15–20 minutes early with your notebook and pen. See you bright and early tomorrow!`,
    },
    morning: {
      subject: "Good Morning! Physical Masterclass Starts TODAY at 8:00 AM WAT",
      headerSubline: "Today's Reminder • Doors Open Soon!",
      greetingHeading: `Good Morning ${safeName}, Today is the Day!`,
      introParagraph: `The <strong>Physical Masterclass with Joseph Adeniran</strong> holds <strong>THIS MORNING — Saturday, 5th December, 2026 at 8:00 AM WAT</strong>! Doors open early for check-in. Here is the venue and address as you head out:`,
      dateDisplay: "TODAY — Saturday, 5th December, 2026",
      closingParagraph: `Safe travels on your way over! Come with your notebook, pen, and expectations — we are excited to receive you this morning.`,
    },
  };

  const {
    subject,
    headerSubline,
    greetingHeading,
    introParagraph,
    dateDisplay,
    closingParagraph,
  } = copyByMode[mode];

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: details.to,
    subject,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; background-color: #04241e; color: #f3f7f4; border-radius: 12px;">
        <div style="border-bottom: 2px solid #c4f849; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="color: #c4f849; margin: 0; font-size: 30px; letter-spacing: 2px; text-transform: uppercase;">PHYSICAL MASTERCLASS</h1>
          <p style="margin: 6px 0 0 0; color: #a7c4bc; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">${headerSubline}</p>
        </div>

        <h2 style="color: #ffffff; margin-top: 0;">${greetingHeading}</h2>
        <p style="color: #d6e4df; line-height: 1.6;">
          ${introParagraph}
        </p>

        <table style="width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px; background-color: #031915; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Date</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #c4f849; text-align: right; border-bottom: 1px solid #0d3a30;">${dateDisplay}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Time</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">8:00 AM WAT</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8; border-bottom: 1px solid #0d3a30;">Venue</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #ffffff; text-align: right; border-bottom: 1px solid #0d3a30;">${safeVenueName}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; color: #8fb3a8;">Address</td>
            <td style="padding: 12px 16px; font-weight: bold; color: #d6e4df; text-align: right;">${safeVenueAddress}</td>
          </tr>
        </table>

        ${mapsButtonHtml}
        ${extraNoteHtml}

        <p style="color: #8fb3a8; font-size: 13px; line-height: 1.6;">
          ${closingParagraph}
        </p>

        <hr style="border: 0; border-top: 1px solid #0d3a30; margin: 24px 0;">
        <p style="color: #6c9186; font-size: 12px; text-align: center; margin: 0;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error(`Error sending venue email to ${details.to}:`, error);
    return false;
  }
}

export interface MasterclassThankYouEmailDetails {
  to: string;
  fullName: string;
  reviewUrl: string;
  extraNote?: string;
}

export async function sendMasterclassThankYouEmail(details: MasterclassThankYouEmailDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  if (!details.to) return false;

  const safeName = escapeHtml(details.fullName || "Participant");
  const safeReviewUrl = escapeHtml(details.reviewUrl);
  const safeExtraNote = details.extraNote ? escapeHtml(details.extraNote) : "";

  const extraNoteHtml = safeExtraNote
    ? `
        <div style="margin: 20px 0; padding: 14px 16px; background-color: #07332a; border-left: 4px solid #c4f849; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #c4f849;">A Note from Joseph Adeniran</h4>
          <p style="margin: 0; color: #d6e4df; font-size: 13px; line-height: 1.6; white-space: pre-wrap;">${safeExtraNote}</p>
        </div>
      `
    : "";

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: details.to,
    subject: "Thank You for Attending the Physical Masterclass! Share Your Review",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; background-color: #04241e; color: #f3f7f4; border-radius: 12px;">
        <div style="border-bottom: 2px solid #c4f849; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="color: #c4f849; margin: 0; font-size: 28px; letter-spacing: 2px; text-transform: uppercase;">PHYSICAL MASTERCLASS</h1>
          <p style="margin: 6px 0 0 0; color: #a7c4bc; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Thank You • Lagos</p>
        </div>

        <h2 style="color: #ffffff; margin-top: 0;">Thank You for Being in the Room, ${safeName}!</h2>
        <p style="color: #d6e4df; line-height: 1.7;">
          Thank you for showing up, leaning in, and being part of today&apos;s <strong>Physical Masterclass with Joseph Adeniran</strong> in Lagos. Our prayer and expectation is that the clarity and frameworks shared today translate into bold, disciplined execution in this new season.
        </p>

        ${extraNoteHtml}

        <div style="margin: 24px 0; padding: 20px; background-color: #031915; border: 1px solid #0d3a30; border-radius: 8px;">
          <h3 style="margin: 0 0 8px 0; color: #c4f849; font-size: 16px; text-transform: uppercase; letter-spacing: 1px;">We&apos;d Love Your Feedback (Takes 1 Minute)</h3>
          <p style="margin: 0 0 18px 0; color: #d6e4df; font-size: 14px; line-height: 1.6;">
            Please share what stood out for you, the next action you&apos;re taking from today&apos;s session, and how we can make future masterclasses even better:
          </p>
          <div style="text-align: center; margin: 18px 0 8px 0;">
            <a href="${safeReviewUrl}" style="background-color: #c4f849; color: #04241e; padding: 14px 30px; text-decoration: none; font-weight: bold; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; display: inline-block;">
              Share Your Masterclass Review &rarr;
            </a>
          </div>
        </div>

        <p style="color: #8fb3a8; font-size: 12px; line-height: 1.5;">
          If the button above doesn&apos;t open, copy and paste this link into your browser:<br/>
          <a href="${safeReviewUrl}" style="color: #c4f849; word-break: break-all;">${safeReviewUrl}</a>
        </p>

        <hr style="border: 0; border-top: 1px solid #0d3a30; margin: 24px 0;">
        <p style="color: #6c9186; font-size: 12px; text-align: center; margin: 0;">&copy; ${new Date().getFullYear()} NexLeadership Community. All rights reserved.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error(`Error sending thank-you email to ${details.to}:`, error);
    return false;
  }
}

export interface MasterclassReviewDetails {
  name: string;
  stoodOut: string;
  nextAction: string;
  improvement: string;
}

export async function sendMasterclassReviewAdminEmail(details: MasterclassReviewDetails) {
  if (!smtpEmail || !smtpPassword) {
    console.error("SMTP_EMAIL or SMTP_PASSWORD environment variables are missing!");
    return false;
  }

  const safeName = escapeHtml(details.name);
  const safeStoodOut = escapeHtml(details.stoodOut);
  const safeNextAction = escapeHtml(details.nextAction);
  const safeImprovement = details.improvement
    ? escapeHtml(details.improvement)
    : "<em>None provided</em>";

  const mailOptions = {
    from: `"${fromName}" <${smtpEmail}>`,
    to: BECOMING_LAGOS_ADMIN_EMAIL,
    subject: `New Masterclass Review from ${details.name}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #051a14; margin-top: 0;">New Physical Masterclass Review</h2>
        <p style="color: #555; font-size: 14px;"><strong>Participant Name:</strong> ${safeName}</p>

        <div style="margin: 16px 0; padding: 14px; background-color: #f6faf8; border-left: 4px solid #18b86a; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #051a14;">What Stood Out:</h4>
          <p style="margin: 0; color: #333; white-space: pre-wrap; line-height: 1.5;">${safeStoodOut}</p>
        </div>

        <div style="margin: 16px 0; padding: 14px; background-color: #f9fbe7; border-left: 4px solid #8bc34a; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #051a14;">Next Action Taking:</h4>
          <p style="margin: 0; color: #333; white-space: pre-wrap; line-height: 1.5;">${safeNextAction}</p>
        </div>

        <div style="margin: 16px 0; padding: 14px; background-color: #fff8e1; border-left: 4px solid #f5c518; border-radius: 4px;">
          <h4 style="margin: 0 0 6px 0; color: #051a14;">What We Should Improve On:</h4>
          <p style="margin: 0; color: #333; white-space: pre-wrap; line-height: 1.5;">${safeImprovement}</p>
        </div>

        <hr style="border: 0; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} NexLeadership Community.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending masterclass review admin email:", error);
    return false;
  }
}
