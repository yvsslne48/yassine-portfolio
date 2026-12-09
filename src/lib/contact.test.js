import { describe, expect, it } from 'vitest';
import { EMAILJS_ENDPOINT, emailJsBody } from './contact.js';

describe('emailJsBody', () => {
  const form = { name: 'Sara', email: 'sara@example.com', subject: 'PFE internship', message: 'Hello Yassine' };

  it('keeps the EmailJS service, template and public key from the previous site', () => {
    const body = emailJsBody(form, 'yassineamrani.dev@gmail.com');
    expect(body.service_id).toBe('service_abc123');
    expect(body.template_id).toBe('template_g8e66zs');
    expect(body.user_id).toBe('z915xx7m8MZPI0pjl');
  });

  it('sends every form field plus the recipient as template params', () => {
    const body = emailJsBody(form, 'yassineamrani.dev@gmail.com');
    expect(body.template_params).toEqual({ ...form, to_email: 'yassineamrani.dev@gmail.com' });
  });

  it('posts to the EmailJS REST endpoint', () => {
    expect(EMAILJS_ENDPOINT).toBe('https://api.emailjs.com/api/v1.0/email/send');
  });
});
