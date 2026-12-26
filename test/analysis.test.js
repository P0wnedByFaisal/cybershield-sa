import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectLink, inspectMessage, inspectPassword, generateExamplePassword } from '../src/analysis.js';
const has = (out, id) => out.flags.some(x => x.id === id);
test('normal HTTPS link has no obvious indicator, not a safety verdict', () => {
  assert.deepEqual(inspectLink('https://example.org/'), { host:'example.org', protocol:'https:', flags:[], level:'none' });
});
test('bare domain handled as a URL', () => assert.equal(inspectLink('example.org').host,'example.org'));
test('userinfo reveals real destination', () => {
  const out = inspectLink('https://trusted.example@evil.invalid/verify');
  assert.equal(out.host,'evil.invalid');
  assert.equal(out.level,'high');
  assert.ok(has(out,'credentials'));
});
test('HTTP and IP address warning', () => {
  const out=inspectLink('http://192.0.2.1:8080/');
  assert.ok(has(out,'http')); assert.ok(has(out,'ip')); assert.ok(has(out,'port'));
});
test('IPv6 literal', () => assert.ok(has(inspectLink('https://[2001:db8::1]/'),'ip')));
test('IDN encoding is flagged without declaring every IDN unsafe', () => assert.ok(has(inspectLink('https://مثال.invalid/'),'punycode')));
test('shortener match is exact', () => {
  assert.ok(has(inspectLink('https://bit.ly/example'),'shortener'));
  assert.equal(has(inspectLink('https://notbit.ly/'),'shortener'),false);
});
test('non-web protocols rejected', () => {
  for (const v of ['javascript:alert(1)','file:///tmp/x','ftp://example.org','data:text/html,hi']) assert.equal(inspectLink(v).error,'protocol');
});
test('empty malformed oversized URLs rejected', () => {
  for (const v of ['', 'not a url', 'https://', 'x'.repeat(2049)]) assert.equal(inspectLink(v).error,'invalidUrl');
});
test('English phishing cues', () => {
  const out=inspectMessage('Urgent: send your verification code immediately to pay the fee.');
  assert.ok(has(out,'urgency')); assert.ok(has(out,'secretRequest')); assert.ok(has(out,'moneyRequest')); assert.equal(out.level,'high');
});
test('Arabic phishing cues', () => {
  const out=inspectMessage('عاجل: أرسل رمز التحقق لدفع الرسوم الآن');
  assert.ok(has(out,'urgency')); assert.ok(has(out,'secretRequest')); assert.ok(has(out,'moneyRequest')); assert.equal(out.level,'high');
});
test('empty or very long message rejected', () => {
  assert.equal(inspectMessage('').error,'invalidMessage');
  assert.equal(inspectMessage('x'.repeat(4001)).error,'invalidMessage');
});
test('ordinary message gets no obvious indicator', () => assert.equal(inspectMessage('Good morning, see you tomorrow.').level,'none'));
test('password common/short/repeated patterns', () => {
  assert.equal(inspectPassword('123456').level,'high');
  assert.ok(inspectPassword('password123').flags.includes('commonPattern'));
  assert.ok(inspectPassword('abcdabcdabcdabcd').flags.includes('repeated'));
  assert.equal(inspectPassword('short').level,'high');
});
test('long password has no obvious marker but is not verified secure', () => {
  const out=inspectPassword('S0me+madeup-Example99');
  assert.equal(out.length,21);
  assert.equal(out.level,'none');
  assert.equal('raw' in out,false);
});
test('empty and oversized passwords rejected', () => {
  assert.equal(inspectPassword('').error,'invalidPassword');
  assert.equal(inspectPassword('x'.repeat(257)).error,'invalidPassword');
});
test('random generator uses expected alphabet and length; rejects invalid length', () => {
  const a=generateExamplePassword(24), b=generateExamplePassword(24);
  assert.match(a,/^[A-Za-z0-9_-]{24}$/);
  assert.notEqual(a,b);
  assert.throws(()=>generateExamplePassword(10),RangeError);
});
