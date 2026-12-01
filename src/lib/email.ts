const MAILBOX_ID  = import.meta.env.VITE_HOSTINGER_MAILBOX_ID as string
const MAIL_TOKEN  = import.meta.env.VITE_HOSTINGER_MAIL_TOKEN as string
const FROM_EMAIL  = import.meta.env.VITE_CONTACT_FROM_EMAIL as string
const NOTIFY_EMAIL = import.meta.env.VITE_CONTACT_NOTIFY_EMAIL as string

export interface ContactFormData {
  name: string
  organisation: string
  email: string
  phone: string
  enquiryType: string
  message: string
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const enquiryLabel: Record<string, string> = {
    general:     'General Enquiry',
    project:     'Project',
    tender:      'Tender / Proposal',
    partnership: 'Partnership',
    support:     'Support',
  }

  const subject = `[${enquiryLabel[data.enquiryType] ?? data.enquiryType}] New enquiry from ${data.name}`

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
      <div style="background: linear-gradient(135deg, #0ea5e9, #8b5cf6); padding: 24px 32px; border-radius: 12px 12px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 20px;">New Website Enquiry</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 4px 0 0; font-size: 13px;">Adequate Strategies — adqs.co.za</p>
      </div>
      <div style="background: #f8fafc; padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #64748b; width: 140px; vertical-align: top;">Enquiry type</td>
            <td style="padding: 8px 0; font-size: 13px; font-weight: 600; color: #0ea5e9;">${enquiryLabel[data.enquiryType] ?? data.enquiryType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #64748b; vertical-align: top;">Name</td>
            <td style="padding: 8px 0; font-size: 13px; font-weight: 500;">${data.name}</td>
          </tr>
          ${data.organisation ? `
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #64748b; vertical-align: top;">Organisation</td>
            <td style="padding: 8px 0; font-size: 13px;">${data.organisation}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #64748b; vertical-align: top;">Email</td>
            <td style="padding: 8px 0; font-size: 13px;"><a href="mailto:${data.email}" style="color: #0ea5e9;">${data.email}</a></td>
          </tr>
          ${data.phone ? `
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #64748b; vertical-align: top;">Phone</td>
            <td style="padding: 8px 0; font-size: 13px;">${data.phone}</td>
          </tr>` : ''}
        </table>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 12px; color: #64748b; margin: 0 0 8px;">Message</p>
        <p style="font-size: 13px; line-height: 1.7; white-space: pre-wrap; margin: 0;">${data.message}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0 16px;" />
        <p style="font-size: 11px; color: #94a3b8; margin: 0;">
          Sent from the Adequate Strategies website contact form · ${new Date().toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })} SAST
        </p>
      </div>
    </div>
  `

  const response = await fetch(
    `https://api.hostinger.com/v1/emails/${MAILBOX_ID}/messages`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MAIL_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: { name: 'Adequate Strategies Website', email: FROM_EMAIL },
        to: [{ email: NOTIFY_EMAIL }],
        reply_to: [{ name: data.name, email: data.email }],
        subject,
        html,
      }),
    }
  )

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Email send failed: ${response.status} — ${err}`)
  }
}
