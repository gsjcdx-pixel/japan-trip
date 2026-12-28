// Writes the subscribable reminder feeds reminders-{he,ru,en}.ics to the site root. Run by build.py: node build/ics.js <site url>
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), SITE = process.argv[2];
const read = (f, d) => { try { return fs.readFileSync(path.join(R, f), 'utf8'); } catch (e) { if (d !== undefined) return d; throw e; } };

// Same data the page shows: data.js, the plan variant app.js applies, then the shared (not per-browser) done state.
const mtm = /const MTM_UI=true\b/.test(read('src/app.js'));
const { CHECKS, HOTELS } = vm.runInNewContext(read('src/data.js') + `\n;applyPlan(${mtm});({CHECKS,HOTELS})`, { window: {} });
const shared = JSON.parse(read('checks-state.json', '{}')), stay = JSON.parse(read('stay-state.json', '{}'));
const booked = (h, i) => !!h.name && [h.name, ...(h.opts || []).filter(o => o[1].en.startsWith('★')).map(o => o[0])]
  .some(n => stay[(h.k != null ? h.k : i) + '|' + n] === 'b');
const AUTO = { c1: () => HOTELS.every(booked) }; // mirrors CHECKS_AUTO in app.js
const isDone = c => AUTO[c.id] ? AUTO[c.id]() : !!(c.done || shared[c.id]);

const STR = {
  he: { name: 'יפן 2027 · תזכורות', soon: 'מתקרב', due: 'מועד אחרון' },
  ru: { name: 'Япония 2027 · напоминания', soon: 'Скоро', due: 'Срок' },
  en: { name: 'Japan 2027 reminders', soon: 'Coming up', due: 'Due' },
};
const addDays = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const ymd = iso => iso.replace(/-/g, '');
const plain = s => String(s).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const esc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// RFC 5545 3.1: at most 75 octets per line, continuation lines start with a space; never split a UTF-8 character
const fold = line => {
  let out = '', len = 0;
  for (const ch of line) {
    const n = Buffer.byteLength(ch);
    if (len + n > 75) { out += '\r\n '; len = 1; }
    out += ch; len += n;
  }
  return out;
};
const clip = (s, n) => { const a = [...s]; return a.length > n ? a.slice(0, n - 1).join('').trimEnd() + '…' : s; };
const now = new Date().toISOString().replace(/[-:]|\.\d+/g, '');

for (const [lang, s] of Object.entries(STR)) {
  const file = path.join(R, `reminders-${lang}.ics`);
  // DTSTAMP of the previous build, keyed by the rest of the event, so unchanged events give unchanged bytes
  const old = new Map();
  for (const ev of read(`reminders-${lang}.ics`, '').replace(/\r?\n /g, '').match(/BEGIN:VEVENT[\s\S]*?END:VEVENT/g) || []) {
    const lines = ev.split(/\r?\n/), st = lines.find(l => l.startsWith('DTSTAMP:'));
    if (st) old.set(lines.filter(l => l !== st).join('\n'), st.slice(8));
  }
  const event = (c, kind, date) => {
    const text = plain(c.x[lang] ?? c.x.en), due = c.due.split('-').reverse().join('/');
    const summary = esc(`${kind === 'soon' ? '⏳ ' + s.soon : '🔔 ' + s.due} ${due}: ${clip(text, 70)}`);
    const lines = ['BEGIN:VEVENT', `UID:${c.id}-${kind}@japan-trip-2027`, `DTSTART;VALUE=DATE:${ymd(date)}`,
      `DTEND;VALUE=DATE:${ymd(addDays(date, 1))}`, `SUMMARY:${summary}`,
      `DESCRIPTION:${esc(`${text}\n\n${s.due}: ${due}\n${SITE}`)}`, `URL:${SITE}`, 'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${summary}`, 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT'];
    lines.splice(2, 0, 'DTSTAMP:' + (old.get(lines.join('\n')) || now));
    return lines;
  };
  const events = CHECKS.filter(c => !isDone(c)).sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id)).flatMap(c => {
    const from = c.from || addDays(c.due, -14);
    return [...(from < c.due ? event(c, 'soon', from) : []), ...event(c, 'due', c.due)];
  });
  const cal = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//japan-trip//reminders//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `NAME:${esc(s.name)}`, `X-WR-CALNAME:${esc(s.name)}`, 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H',
    ...events, 'END:VCALENDAR'];
  fs.writeFileSync(file, cal.map(fold).join('\r\n') + '\r\n', 'utf8');
  console.log(path.basename(file), events.filter(l => l === 'BEGIN:VEVENT').length, 'events');
}
