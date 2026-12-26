export const sources = {
  nca: 'https://nca.gov.sa/ar/cyber-awareness/',
  ncaCampaign: 'https://nca.gov.sa/ar/news/aamn-news/',
  cisa: 'https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf',
  report: 'https://my.gov.sa/.well-known/services/398352'
};
export const signals = {
  http: ['الرابط يستخدم HTTP دون تشفير النقل.', 'The link uses HTTP without transport encryption.'],
  credentials: ['يحتوي الرابط على معلومات دخول قبل اسم المضيف؛ قد يخفي الوجهة الحقيقية.', 'Credentials before the hostname could disguise the true destination.'],
  ip: ['الوجهة عنوان IP بدل اسم نطاق مألوف.', 'The destination is an IP address rather than a familiar domain.'],
  punycode: ['اسم نطاق دولي مشفّر؛ تحقق من الأحرف المتشابهة.', 'Internationalized domain encoding: verify look-alike characters.'],
  shortener: ['خدمة اختصار روابط تخفي الوجهة النهائية.', 'A URL shortener hides the ultimate destination.'],
  subdomains: ['عدد كبير من أجزاء النطاق؛ اقرأ المضيف الفعلي بعناية.', 'Many subdomains: inspect the actual hostname carefully.'],
  localHost: ['المضيف ليس اسم نطاق عامًا معتادًا.', 'The hostname is not a typical public domain.'],
  port: ['يستخدم الرابط منفذًا غير افتراضي.', 'The link uses a non-default port.'],
  encoded: ['يحتوي الرابط على أحرف مشفّرة أو اتجاه نص غير معتاد.', 'Encoded characters or unusual text direction are present.'],
  sensitiveWords: ['توجد كلمات مرتبطة بطلبات تسجيل الدخول أو تحديث الحساب.', 'The address contains login or account-update vocabulary.'],
  urgency: ['ضغط زمني أو استعجال غير معتاد.', 'Unusual urgency or time pressure.'],
  secretRequest: ['إشارة إلى كلمة مرور أو رمز تحقق؛ لا تشارك بياناتك السرية.', 'References a password or verification code; never share secrets.'],
  moneyRequest: ['إشارة إلى دفع أو بيانات مالية.', 'References a payment or financial details.'],
  reward: ['وعد بهدية أو جائزة محتملة.', 'A possible gift or prize lure.'],
  threat: ['تهديد بإيقاف حساب أو إغلاقه.', 'A threat of account closure or suspension.'],
  messageLink: ['توجد إشارة إلى رابط في الرسالة؛ تحقق من المرسل مستقلًا.', 'A link appears in the message; verify the sender independently.'],
  shortPassword: ['جرّب مثالًا أطول، من 16 حرفًا على الأقل.', 'Try a longer example, at least 16 characters.'],
  commonPattern: ['يحتوي المثال على نمط شائع وسهل التخمين.', 'The example contains a common, guessable pattern.'],
  repeated: ['توجد أحرف أو مقاطع مكررة.', 'Repeated characters or segments are present.']
};
export const lessons = [
  { title: ['التصيّد الإلكتروني','Phishing'], detail: ['تحقق من المرسل عبر تطبيق أو موقع رسمي مستقل. لا تضغط على رابط مشبوه ولا تفتح المرفقات المتوقعة بشكل غير معتاد.','Verify the sender through an independent official app or website. Avoid suspicious links and unexpected attachments.'], source: 'cisa', icon: '✉' },
  { title: ['كلمات المرور','Passwords'], detail: ['استخدم كلمات مرور طويلة وفريدة لكل حساب، واحفظها في مدير كلمات مرور موثوق.','Use long, unique passwords for each account and store them in a trusted password manager.'], source: 'cisa', icon: '⌘' },
  { title: ['التحقق متعدد العوامل','Multi-factor authentication'], detail: ['فعّل التحقق متعدد العوامل، ولا تشارك رمز التحقق مع أي شخص يطلبه.','Enable multifactor authentication and never share verification codes with someone who requests them.'], source: 'cisa', icon: '◈' },
  { title: ['التحديث والنسخ الاحتياطي','Updates and backups'], detail: ['فعّل التحديثات التلقائية من المصادر الموثوقة واحتفظ بنسخ احتياطية دورية يمكنك استعادتها.','Enable automatic updates from trusted sources and maintain recoverable backups.'], source: 'ncaCampaign', icon: '↻' }
];
export const incidents = [
  { title:['وصلتني رسالة مشبوهة','I received a suspicious message'], steps:[['لا تضغط أي رابط أو مرفق.','Do not open links or attachments.'],['تحقق من الجهة عبر تطبيقها الرسمي أو رقم تعرفه مسبقًا.','Verify via the official app or a number you already know.'],['بلّغ عن الرسالة واحذفها بعد حفظ الأدلة اللازمة.','Report the message; delete it after preserving necessary evidence.']] },
  { title:['أدخلت كلمة مروري أو رمز تحقق','I shared a password or verification code'], steps:[['غيّر كلمة المرور من جهاز موثوق ومن الموقع الرسمي فورًا.','Change the password immediately from a trusted device and official website.'],['سجّل الخروج من الجلسات الأخرى، وراجع وسائل الاسترداد والتحقق الثنائي.','Revoke other sessions, review recovery settings and MFA.'],['غيّر كلمات المرور التي أعدت استخدامها في حسابات أخرى.','Change reused passwords on other accounts.'],['تواصل مع دعم الخدمة الرسمي.','Contact the service’s official support.']] },
  { title:['شاركت بيانات مالية أو حولت مالًا','I shared financial details or sent money'], steps:[['اتصل فورًا بالبنك عبر التطبيق أو الرقم الرسمي واطلب تأمين الحساب.','Contact your bank immediately via its official app or number and request account protection.'],['احتفظ بإيصالات التحويل والرسائل ووقت الحادث دون إعادة نشر البيانات.','Preserve receipts, messages and incident details without republishing sensitive data.'],['استخدم القنوات الرسمية للإبلاغ عن الجرائم المعلوماتية.','Use official cybercrime reporting channels.']] },
  { title:['حمّلت ملفًا مشبوهًا','I downloaded a suspicious file'], steps:[['لا تشغّل الملف؛ إن اشتبهت في تشغيله فافصل الجهاز عن الشبكة.','Do not run it; if you suspect it ran, disconnect the device from the network.'],['تواصل مع دعم تقني موثوق وافحص الجهاز بأداة حماية محدثة.','Contact trusted IT support and scan with an updated security tool.'],['غيّر بيانات الحسابات المتأثرة من جهاز نظيف وموثوق.','Change affected account credentials from a clean, trusted device.']] }
];
export const questions = [
  { prompt:['رسالة تطلب رمز تحقق بحجة تحديث حسابك. ماذا تفعل؟','A message asks for a verification code to update your account. What do you do?'], options:[['أرسل الرمز','Send the code'],['أفتح التطبيق الرسمي للتحقق','Open the official app to verify'],['أعيد إرسال الرسالة للجميع','Forward the message to everyone']], answer:1, explanation:['رمز التحقق سرّ مؤقت. تحقق من الخدمة مباشرة.','Verification codes are temporary secrets; verify directly with the service.'] },
  { prompt:['ما أفضل طريقة لاستخدام كلمات المرور؟','What is the best password habit?'], options:[['كلمة طويلة وفريدة لكل حساب','Long and unique for every account'],['كلمة واحدة لجميع الحسابات','One password for all accounts'],['اسم وتاريخ الميلاد','Name and birth date']], answer:0, explanation:['الفرادة تحد من أثر تسريب كلمة مرور حساب واحد.','Uniqueness limits damage if one account password leaks.'] },
  { prompt:['هل وجود HTTPS يثبت أن الموقع موثوق؟','Does HTTPS prove a website is trustworthy?'], options:[['نعم دائمًا','Always'],['نعم إذا كان يظهر قفل','Yes, if there is a lock'],['لا؛ التشفير لا يثبت هوية الجهة','No; encryption is not proof of the organization’s identity']], answer:2, explanation:['يمكن لمواقع الاحتيال استخدام HTTPS أيضًا. تحقق من النطاق والجهة.','Scam sites may use HTTPS too. Verify the domain and organization.'] },
  { prompt:['ما فائدة التحقق متعدد العوامل؟','Why enable multifactor authentication?'], options:[['طبقة إضافية لحماية الدخول','An extra layer for sign-in'],['يسمح بإعادة استخدام كلمة المرور','It makes password reuse fine'],['يغني عن تحديث النظام','It replaces software updates']], answer:0, explanation:['يتطلب التحقق الإضافي ما يتجاوز كلمة المرور وحدها.','An additional factor provides protection beyond the password alone.'] },
  { prompt:['وصلتك رسالة عن جائزة تشترط دفع رسوم. ماذا تفعل؟','A prize message requests a fee. What should you do?'], options:[['أدفع بسرعة','Pay quickly'],['أتحقق من المصدر الرسمي بصورة مستقلة','Independently check the official source'],['أشارك بيانات البطاقة','Share card details']], answer:1, explanation:['العروض المغرية والضغط قد تكون مؤشرات احتيال.','Enticing offers and pressure may be indicators of fraud.'] },
  { prompt:['كيف تحصل على تحديثات آمنة؟','How should you get safe updates?'], options:[['من مرفق رسالة مجهولة','From an unknown attachment'],['من أي موقع يعرض تحديثًا','From any website offering an update'],['من إعدادات النظام أو متجر رسمي','From system settings or an official store']], answer:2, explanation:['التحديثات من مصادر موثوقة تقلل خطر الملفات الخبيثة.','Trusted update sources reduce the risk of malicious files.'] }
];
