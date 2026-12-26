// Educational, deterministic checks. No network requests, redirects or DNS lookups.
const result = (flags) => ({ flags, level: flags.some(f => f.severity === 'high') ? 'high' : flags.length ? 'caution' : 'none' });
const flag = (id, severity = 'medium') => ({ id, severity });
const shorteners = new Set(['bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'cutt.ly', 'ow.ly', 'rb.gy']);
export function inspectLink(value) {
  const raw = String(value ?? '').trim();
  if (!raw || raw.length > 2048) return { error: 'invalidUrl' };
  let url;
  try {
    if (!/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(raw)) {
      if (/^[a-z]+:/i.test(raw) && !/^[^/?#\s]+:\d+(?:[/?#]|$)/.test(raw)) return { error: 'protocol' };
      url = new URL('https://' + raw);
    } else url = new URL(raw);
  } catch { return { error: 'invalidUrl' }; }
  if (!['http:', 'https:'].includes(url.protocol)) return { error: 'protocol' };
  if (!url.hostname || /\s/.test(raw)) return { error: 'invalidUrl' };
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const flags = [];
  if (url.protocol === 'http:') flags.push(flag('http'));
  if (url.username || url.password) flags.push(flag('credentials', 'high'));
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.startsWith('[')) flags.push(flag('ip'));
  if (host.includes('xn--')) flags.push(flag('punycode'));
  if (shorteners.has(host)) flags.push(flag('shortener'));
  if (host.split('.').length >= 5) flags.push(flag('subdomains'));
  if (!host.includes('.') && !host.startsWith('[')) flags.push(flag('localHost'));
  if (url.port) flags.push(flag('port'));
  if (/%[0-9a-f]{2}/i.test(raw) || /[\u202A-\u202E\u2066-\u2069]/u.test(raw)) flags.push(flag('encoded'));
  if (/(?:^|[./_?&=-])(verify|urgent|reset|signin|login|account|update|otp)(?:[./_?&=-]|$)/i.test(host + url.pathname + url.search)) flags.push(flag('sensitiveWords'));
  return { host, protocol: url.protocol, ...result(flags) };
}
const messageRules = [
  ['urgency', /urgent|immediately|within\s+\d+|final notice|act now|عاجل|فور[اًاهي]?|خلال\s+\d+|الآن|آخر\s+فرصة/iu],
  ['secretRequest', /\botp\b|verification code|one.time (?:code|password)|password|رمز\s+(?:التحقق|التفعيل)|كلمة\s+المرور|الرقم\s+السري|رمز\s+الدخول/iu, 'high'],
  ['moneyRequest', /payment|transfer|fee|bank details|card number|دفع|رسوم|حوالة|تحويل|رقم\s+البطاقة|بيانات\s+البنك/iu],
  ['reward', /prize|winner|you (?:have )?won|free gift|جائزة|مبروك|ربحت|هدية/iu],
  ['threat', /suspend|blocked|locked|terminate|إيقاف|ايقاف|حظر|تعليق\s+الحساب|إغلاق\s+الحساب/iu],
  ['messageLink', /https?:\/\/|www\.|bit\.ly\/|tinyurl\.com\//iu]
];
export function inspectMessage(value) {
  const raw = String(value ?? '').trim();
  if (!raw || raw.length > 4000) return { error: 'invalidMessage' };
  return result(messageRules.filter(([, regex]) => regex.test(raw)).map(([id, , severity]) => flag(id, severity)));
}
export function inspectPassword(value) {
  const raw = String(value ?? '');
  const length = [...raw].length;
  if (!length || length > 256) return { error: 'invalidPassword' };
  const flags = [];
  if (length < 16) flags.push('shortPassword');
  if (/(password|qwerty|123456|admin|letmein|كلمةالمرور)/iu.test(raw)) flags.push('commonPattern');
  if (/(.)\1{3,}/u.test(raw) || /^(.*)\1{2,}$/u.test(raw)) flags.push('repeated');
  const level = flags.includes('commonPattern') || flags.includes('repeated') || length < 8 ? 'high' : flags.length ? 'caution' : 'none';
  return { length, flags, level };
}
// 64 symbols => unbiased mapping from each byte. Never logs or persists output.
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export function generateExamplePassword(length = 24, random = globalThis.crypto) {
  if (!Number.isInteger(length) || length < 16 || length > 128) throw new RangeError('Length must be 16–128');
  if (!random?.getRandomValues) throw new Error('Secure randomness is unavailable.');
  const bytes = random.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, n => alphabet[n & 63]).join('');
}
