# CyberShield SA | الحماية السيبرانية للجميع

**Free, privacy-first cybersecurity education for Arabic and English speakers.**

CyberShield SA helps students, families and other community members recognize common online scams, understand suspicious links and build safer digital habits. It is an independent educational project, not an official Saudi government service or a security certification tool.

## Try the project

**[Open the live website](https://p0wnedbyfaisal.github.io/cybershield-sa/)** — browser tools, no installation required.

For local development:

- Clone or download this public repository.
- Open a local HTTP server from the repository root: `python3 -m http.server 8000`.
- Navigate to `http://localhost:8000`.
- No API keys, backend, sign-in, paid services or runtime dependencies are needed.

## Features

| Feature | Purpose |
| --- | --- |
| Link inspector | Parse HTTP(S) addresses, show the actual hostname, and explain heuristic warning signs without visiting URLs. |
| Message inspector | Explain common Arabic/English phishing cues in text. |
| Password practice | Check a made-up example for limited patterns; generate random training examples using Web Crypto. |
| Short lessons | Learn about phishing, unique passwords, MFA, updates and backups. |
| Six-question quiz | Practice realistic safety decisions and get immediate explanations. |
| Incident guide | Choose a situation and view practical recovery steps and official Saudi reporting resources. |
| Arabic / English | Switch between RTL Arabic and LTR English. |

## Safety and privacy

All tool input is processed in the browser. It is not transmitted, logged, stored in local storage, or sent to a reputation service. The site uses no analytics or external scripts. Normal requests for static site files are visible to the hosting provider; opening an official source link leaves the site. **Never enter actual passwords, verification codes or personal data**, even in local tools.

This is a heuristic learning tool. False positives and false negatives are expected. HTTPS is not proof of trust; flagged indicators do not prove fraud, and no indicators do not imply safety. It does not perform DNS, network, malware or breach checks. Verify requests independently through a known official channel. For financial incidents, contact your bank via official channels immediately.

## Development

Requires Node.js 20+ for tests and Python 3 (or any static HTTP server) for local serving.

```sh
npm test
npm start
```

The browser uses standard HTML/CSS and JavaScript modules. Reusable, pure inspection functions are located in `src/analysis.js`; localized explanations and scenarios are in `src/content.js`; UI behavior is in `src/app.js`. Tests live in `test/`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Requests that improve accessibility, Arabic/English explanations, test coverage and local-only safety checks are especially welcome. The current release is an early prototype; adoption and impact have not yet been measured.

## References

- [Saudi National Cybersecurity Authority: Cyber awareness](https://nca.gov.sa/ar/cyber-awareness/)
- [NCA: Stay safe awareness campaign](https://nca.gov.sa/ar/news/aamn-news/)
- [CISA: Secure Our World – four easy ways to stay safe online](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)
- [Saudi National Platform: Cybercrime reporting service](https://my.gov.sa/.well-known/services/398352)

Materials are original summaries and examples; these organizations do not endorse the project.

## العربية

مشروع مجتمعي مفتوح المصدر ومجاني يهدف إلى رفع الوعي بالأمن السيبراني للناطقين بالعربية والإنجليزية. يمكن للمستخدم فحص **مؤشرات** الروابط والرسائل المشبوهة دون الاتصال بها، والتدرّب على كلمات المرور دون إدخال كلمات مرور حقيقية، وتعلّم أساسيات الحماية، وإجراء اختبار توعوي، والوصول إلى خطوات التعامل مع الحوادث ومصادر الإبلاغ الرسمية.

لتشغيله محليًا: نزّل المشروع، ثم شغّل الأمر `python3 -m http.server 8000` داخل المجلد وافتح `http://localhost:8000`. لتشغيل اختبارات الكود: `npm test`.

النتائج توعوية ولا تضمن أمان الرابط أو الرسالة. نرحب بالمساهمات والتحسينات عبر GitHub.

## License

[MIT](LICENSE). Community contributions are welcome.
