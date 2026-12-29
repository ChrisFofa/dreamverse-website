export const groupEmail = 'info@dreamverse.africa';
export const nomoaEmail = 'hello@nomoaafrica.com';

export const phones = [
  { label: '+263 772 145 215', digits: '263772145215' },
  { label: '+263 787 777 756', digits: '263787777756' },
];

export const whatsappLink = (message?: string, digits = phones[0].digits) =>
  `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const emailLink = (subject: string, body = '', to = groupEmail) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
