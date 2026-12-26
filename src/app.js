import { inspectLink, inspectMessage, inspectPassword, generateExamplePassword } from './analysis.js';
import { sources, signals, lessons, incidents, questions } from './content.js';

let lang = 0;
const $ = id => document.getElementById(id);
const tr = pair => pair[lang];
const translated = [...document.querySelectorAll('[data-en]')].map(element => ({ element, ar: element.textContent.trim(), en: element.dataset.en }));
const cached = {};
const create = (tag, value, className) => {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
};
const labels = {
  high: ['مؤشرات تستدعي الحذر الشديد', 'Strong caution indicators'],
  caution: ['مؤشرات تحتاج إلى تحقق', 'Indicators to review'],
  none: ['لم تُكتشف مؤشرات واضحة', 'No obvious indicators detected'],
  invalidUrl: ['أدخل رابط HTTP أو HTTPS صالحًا لا يتجاوز 2048 حرفًا.','Enter a valid HTTP or HTTPS address of up to 2048 characters.'],
  protocol: ['فقط روابط HTTP و HTTPS مدعومة.','Only HTTP and HTTPS addresses are supported.'],
  invalidMessage: ['أدخل رسالة لا تتجاوز 4000 حرف.','Enter a message of up to 4000 characters.'],
  invalidPassword: ['أدخل مثالًا تدريبيًا لا يتجاوز 256 حرفًا.','Enter a practice example of up to 256 characters.'],
  verified: ['النتيجة لا تثبت أن الرابط أو الرسالة آمنة. تحقق من الجهة عبر قناة رسمية مستقلة.','This does not prove a link or message is safe. Verify the organization through an independent official channel.'],
  passwordNote: ['هذا تقييم تعليمي محدود؛ لا يقيس الانتشار في التسريبات أو الفرادة أو قدرة المهاجم على التخمين. استخدم مدير كلمات مرور موثوقًا.','This limited educational check does not measure breach exposure, uniqueness or attacker guessing ability. Use a trusted password manager.']
};
function renderResult(kind, outcome) {
  cached[kind] = outcome;
  const box = $(kind + '-result');
  box.replaceChildren();
  box.hidden = false;
  box.dataset.level = outcome.error ? 'caution' : outcome.level;
  if (outcome.error) {
    box.append(create('p', tr(labels[outcome.error])));
    return;
  }
  box.append(create('h4', tr(labels[outcome.level])));
  if (outcome.host) {
    box.append(create('p', tr(['اسم المضيف الفعلي:', 'Actual hostname:'])));
    box.append(create('code', outcome.host, 'actual-host'));
  }
  if (outcome.length !== undefined) box.append(create('p', tr(['عدد الأحرف: ', 'Character count: ']) + outcome.length));
  if (outcome.flags.length) {
    const list = create('ul');
    for (const item of outcome.flags) list.append(create('li', tr(signals[typeof item === 'string' ? item : item.id])));
    box.append(list);
  }
  box.append(create('p', tr(kind === 'password' ? labels.passwordNote : labels.verified)));
}
for (const [kind, inspect] of [['link', inspectLink], ['message', inspectMessage], ['password', inspectPassword]]) {
  $(kind + '-form').addEventListener('submit', event => {
    event.preventDefault();
    renderResult(kind, inspect($(kind + '-input').value));
  });
  $(kind + '-input').addEventListener('input', () => {
    delete cached[kind];
    $(kind + '-result').hidden = true;
    $(kind + '-result').replaceChildren();
  });
}
document.querySelector('[data-example="link"]').addEventListener('click', () => {
  $('link-input').value = 'http://example.invalid/verify?account=sample';
  renderResult('link', inspectLink($('link-input').value));
});
document.querySelector('[data-example="message"]').addEventListener('click', () => {
  $('message-input').value = tr(['مثال تدريبي: تم تعليق الحساب. أرسل رمز التحقق فورًا لدفع الرسوم.','Practice example: Your account is suspended. Send your verification code immediately to pay the fee.']);
  renderResult('message', inspectMessage($('message-input').value));
});
$('show-password').addEventListener('change', () => {
  $('password-input').type = $('show-password').checked ? 'text' : 'password';
});
$('generate').addEventListener('click', () => {
  try {
    $('password-input').value = generateExamplePassword();
    $('show-password').checked = true;
    $('password-input').type = 'text';
    renderResult('password', inspectPassword($('password-input').value));
  } catch {
    const box = $('password-result');
    box.hidden = false;
    box.dataset.level = 'caution';
    box.replaceChildren(create('p', tr(['تعذّر توليد مثال عشوائي آمن في هذا المتصفح.', 'Secure random generation is unavailable in this browser.'])));
  }
});
function renderContent() {
  const lessonBox = $('lessons');
  lessonBox.replaceChildren();
  for (const lesson of lessons) {
    const card = create('article', undefined, 'lesson');
    const icon = create('span', lesson.icon, 'tool-icon');
    icon.setAttribute('aria-hidden', 'true');
    const link = create('a', tr(['المصدر الرسمي ↗','Official source ↗']));
    link.href = sources[lesson.source];
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.append(icon, create('h3', tr(lesson.title)), create('p', tr(lesson.detail)), link);
    lessonBox.append(card);
  }
  const incidentBox = $('incidents');
  const open = [...incidentBox.querySelectorAll('details')].map(d => d.open);
  incidentBox.replaceChildren();
  incidents.forEach((item, index) => {
    const detail = create('details');
    detail.open = open[index] ?? false;
    const list = create('ol');
    for (const step of item.steps) list.append(create('li', tr(step)));
    detail.append(create('summary', tr(item.title)), list);
    incidentBox.append(detail);
  });
}
let questionIndex = 0;
let score = 0;
let selected = null;
function renderQuiz() {
  const box = $('quiz');
  box.replaceChildren();
  if (questionIndex >= questions.length) {
    box.append(create('h3', tr(['أكملت الاختبار!', 'Quiz complete!'])), create('p', tr(['نتيجتك: ', 'Your score: ']) + score + ' / ' + questions.length), create('p', tr(['راجع الدروس أعلاه لترسيخ عاداتك الآمنة.', 'Review the lessons above to reinforce safer habits.'])));
    const restart = create('button', tr(['أعد الاختبار', 'Try again']), 'primary');
    restart.type = 'button';
    restart.addEventListener('click', () => { questionIndex = 0; score = 0; selected = null; renderQuiz(); $('quiz').querySelector('button')?.focus(); });
    box.append(restart);
    return;
  }
  const question = questions[questionIndex];
  box.append(create('p', tr(['السؤال ', 'Question ']) + (questionIndex + 1) + ' / ' + questions.length));
  const progress = create('progress');
  progress.max = questions.length;
  progress.value = questionIndex + (selected === null ? 0 : 1);
  progress.setAttribute('aria-label', tr(['تقدم الاختبار', 'Quiz progress']));
  box.append(progress, create('h3', tr(question.prompt)));
  question.options.forEach((option, i) => {
    const button = create('button', tr(option), 'option');
    button.type = 'button';
    if (selected !== null) {
      button.disabled = true;
      if (i === question.answer) {
        button.classList.add('correct');
        button.textContent += tr([' — الإجابة الصحيحة',' — Correct answer']);
      } else if (i === selected) {
        button.classList.add('incorrect');
        button.textContent += tr([' — إجابتك',' — Your answer']);
      }
    }
    button.addEventListener('click', () => {
      if (selected !== null) return;
      selected = i;
      if (i === question.answer) score++;
      renderQuiz();
      $('next-question').focus();
    });
    box.append(button);
  });
  if (selected !== null) {
    const prefix = selected === question.answer ? tr(['صحيح! ', 'Correct! ']) : tr(['ليست الإجابة الأفضل. ', 'Not the best answer. ']);
    box.append(create('p', prefix + tr(question.explanation), 'quiz-feedback'));
    const next = create('button', questionIndex === questions.length - 1 ? tr(['عرض النتيجة', 'Show score']) : tr(['التالي', 'Next']), 'primary');
    next.id = 'next-question';
    next.type = 'button';
    next.addEventListener('click', () => { questionIndex++; selected = null; renderQuiz(); $('quiz').querySelector('button')?.focus(); });
    box.append(next);
  }
}
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang ? 'en' : 'ar';
  document.documentElement.dir = lang ? 'ltr' : 'rtl';
  document.title = tr(['CyberShield SA | حماية رقمية للجميع', 'CyberShield SA | Digital safety for everyone']);
  $('lang').textContent = lang ? 'العربية' : 'English';
  $('lang').lang = lang ? 'ar' : 'en';
  for (const { element, ar, en } of translated) element.textContent = lang ? en : ar;
  renderContent();
  renderQuiz();
  for (const [kind, outcome] of Object.entries(cached)) renderResult(kind, outcome);
}
$('lang').addEventListener('click', () => setLanguage(lang ? 0 : 1));
renderContent();
renderQuiz();
