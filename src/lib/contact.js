// EmailJS account used by the contact form (unchanged from the previous site).
const SERVICE_ID = 'service_abc123';
const TEMPLATE_ID = 'template_g8e66zs';
const PUBLIC_KEY = 'z915xx7m8MZPI0pjl';

export const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

/** JSON body for the EmailJS REST API: the form fields become template params. */
export function emailJsBody(form, to) {
  return {
    service_id: SERVICE_ID,
    template_id: TEMPLATE_ID,
    user_id: PUBLIC_KEY,
    template_params: { ...form, to_email: to },
  };
}
