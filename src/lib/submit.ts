// Form submission helper — sends to Web3Forms (email) AND opens WhatsApp.
//
// Setup required before production:
// 1. Sign up free at https://web3forms.com (uses Saifilmsproduction11@gmail.com)
// 2. Paste the access key below (replace REPLACE_WITH_WEB3FORMS_ACCESS_KEY).
// 3. Also fine to move to a VITE_WEB3FORMS_KEY env var on Vercel.
//
// WhatsApp number is Mr. Aryan's: +91 9805870919.

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'REPLACE_WITH_WEB3FORMS_ACCESS_KEY';

const OWNER_EMAIL = 'Saifilmsproduction11@gmail.com';
const WHATSAPP_NUMBER = '919805870919'; // international format, no +

export interface SubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType?: string;
  message?: string;
  source: 'contact-form' | 'get-quote-modal';
}

export interface SubmissionResult {
  ok: boolean;
  error?: string;
  whatsappUrl?: string;
}

/** Build a pre-filled WhatsApp URL users can click to continue the convo. */
export function buildWhatsAppUrl(p: SubmissionPayload): string {
  const lines = [
    `*New ${p.source === 'get-quote-modal' ? 'Quote Request' : 'Inquiry'} — Sai Films*`,
    '',
    `*Name:* ${p.name}`,
    `*Email:* ${p.email}`,
    p.phone ? `*Phone:* ${p.phone}` : null,
    p.company ? `*Company:* ${p.company}` : null,
    p.projectType ? `*Project Type:* ${p.projectType}` : null,
    p.message ? `\n*Details:*\n${p.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

/** Submit to Web3Forms. Returns ok=true on successful email delivery. */
export async function submitInquiry(
  p: SubmissionPayload
): Promise<SubmissionResult> {
  const whatsappUrl = buildWhatsAppUrl(p);

  // If the access key hasn't been set yet, fall back to WhatsApp only so the
  // site is usable the moment it's deployed — the owner just needs to paste
  // the key to start receiving emails.
  if (WEB3FORMS_ACCESS_KEY === 'REPLACE_WITH_WEB3FORMS_ACCESS_KEY') {
    return { ok: true, whatsappUrl };
  }

  const body = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `[Sai Films] ${p.source === 'get-quote-modal' ? 'Quote Request' : 'Website Inquiry'} from ${p.name}`,
    from_name: 'Sai Films Website',
    to: OWNER_EMAIL,
    name: p.name,
    email: p.email,
    phone: p.phone ?? '',
    company: p.company ?? '',
    project_type: p.projectType ?? '',
    message: p.message ?? '(no additional details)',
    source: p.source,
  };

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) {
      return {
        ok: false,
        error: json.message || `Request failed (${res.status})`,
        whatsappUrl,
      };
    }
    return { ok: true, whatsappUrl };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error',
      whatsappUrl,
    };
  }
}
