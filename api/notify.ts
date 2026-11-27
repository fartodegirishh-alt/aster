interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

interface NotifyPayload {
  referenceCode?: unknown;
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  category?: unknown;
  material?: unknown;
  productSpec?: unknown;
  message?: unknown;
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let bodyObj: NotifyPayload = {};
  if (typeof req.body === 'string') {
    try {
      bodyObj = JSON.parse(req.body) as NotifyPayload;
    } catch {
      res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    bodyObj = req.body as NotifyPayload;
  }

  const referenceCode = cleanText(bodyObj.referenceCode, 32);
  const name = cleanText(bodyObj.name, 100);
  const company = cleanText(bodyObj.company, 120);
  const email = cleanText(bodyObj.email, 150);
  const phone = cleanText(bodyObj.phone, 30);
  const category = cleanText(bodyObj.category, 60);
  const material = cleanText(bodyObj.material, 80);
  const productSpec = cleanText(bodyObj.productSpec, 200);
  const message = cleanText(bodyObj.message, 2000);

  if (!name || !email || !phone || !message) {
    res.status(400).json({ ok: false, error: 'Missing required enquiry fields' });
    return;
  }

  const summaryText = [
    `New RFQ on Aster Engineering (${referenceCode || 'New'})`,
    `Buyer: ${name}${company ? ` (${company})` : ''}`,
    `Phone: ${phone} | Email: ${email}`,
    `Item: ${productSpec || category} | Material: ${material}`,
    `Details: ${message}`,
  ].join('\n');

  const deliveredChannels: string[] = [];

  // 1. WhatsApp alert via CallMeBot (free personal WhatsApp notifications)
  const callMeBotKey = process.env.CALLMEBOT_API_KEY?.trim();
  const whatsappPhone = (process.env.NOTIFY_WHATSAPP_PHONE || '919881233606').replace(/[^\d]/g, '');
  if (callMeBotKey && whatsappPhone) {
    try {
      const waUrl = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        whatsappPhone
      )}&text=${encodeURIComponent(summaryText)}&apikey=${encodeURIComponent(callMeBotKey)}`;
      const waResp = await fetch(waUrl, { method: 'GET' });
      if (waResp.ok) deliveredChannels.push('whatsapp');
    } catch {
      // Non-fatal: continue trying other configured channels
    }
  }

  // 2. Instant phone push notification via ntfy.sh
  const ntfyTopic = process.env.NTFY_TOPIC?.trim();
  if (ntfyTopic) {
    try {
      const ntfyResp = await fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: 'POST',
        headers: {
          Title: `New Aster RFQ: ${name}`,
          Priority: 'high',
          Tags: 'bell,factory',
        },
        body: summaryText,
      });
      if (ntfyResp.ok) deliveredChannels.push('ntfy');
    } catch {
      // Non-fatal
    }
  }

  // 3. Instant email alert via Resend
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = (process.env.NOTIFY_EMAIL || 'fartodegirish@gmail.com').trim();
  if (resendKey && notifyEmail) {
    try {
      const emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Aster Engineering Website <onboarding@resend.dev>',
          to: [notifyEmail],
          subject: `New Enquiry ${referenceCode || ''} — ${name}${company ? ` (${company})` : ''}`,
          text: summaryText,
        }),
      });
      if (emailResp.ok) deliveredChannels.push('email');
    } catch {
      // Non-fatal
    }
  }

  res.status(200).json({ ok: true, channels: deliveredChannels });
}
