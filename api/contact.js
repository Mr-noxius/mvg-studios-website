// Vercel Function: sends the contact form as an email through Resend.
// Needs RESEND_API_KEY and CONTACT_FROM (an address on a domain verified at Resend).
// CONTACT_TO is optional. Without the key it answers 503 and the form offers a
// ready-made email instead, so a request never disappears.
const LIMITS = { name: 100, company: 120, email: 254, phone: 40, type: 100, date: 10, budget: 60, message: 5000 };
const LABELS = { name: 'Naam', company: 'Bedrijf', email: 'E-mail', phone: 'Telefoon', type: 'Soort', date: 'Datum', budget: 'Budget' };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  let input;
  try {
    input = req.body; // Vercel parses JSON here and throws when it is malformed.
  } catch {
    input = null;
  }
  if (!input || typeof input !== 'object') return res.status(400).json({ error: 'invalid_json' });

  // Filled-in trap field: a bot. Pretend all went well.
  if (input.website) return res.status(200).json({ sent: true });

  const data = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof input[key] === 'string' ? input[key].trim() : '';
    if (value.length > max) return res.status(400).json({ error: `too_long_${key}` });
    data[key] = key === 'message' ? value : value.replace(/[\r\n]+/g, ' ');
  }
  const validEmail = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email);
  if (!data.name || !data.type || !data.message || !validEmail) {
    return res.status(400).json({ error: 'missing_fields' });
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO = 'info@mvgstudios.nl' } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) return res.status(503).json({ error: 'not_configured' });

  const lines = Object.entries(LABELS).filter(([key]) => data[key]).map(([key, label]) => `${label}: ${data[key]}`);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `Aanvraag via de website: ${data.type} (${data.name})`,
        text: [...lines, '', data.message].join('\n'),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}`);
  } catch (error) {
    console.error('Contact form could not be sent:', error.message);
    return res.status(502).json({ error: 'send_failed' });
  }
  return res.status(200).json({ sent: true });
}
