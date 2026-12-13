const db = require('../db');

// "Closed today" switch. Stored as JSON in settings.closure:
//   { on: true, until: 'today' | 'off', date: 'YYYY-MM-DD', message: '...' }
// 'today' turns itself back off after midnight (Westbrook time), so a
// forgotten switch never hides the shop the next day.

const DEFAULT_MESSAGE = "We're closed today. Sorry for the inconvenience, see you next time!";

function todayInMaine() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
}

function read() {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('closure');
  if (!row) return { on: false, until: 'today', date: null, message: '' };
  try { return JSON.parse(row.value); } catch { return { on: false, until: 'today', date: null, message: '' }; }
}

function current() {
  const c = read();
  const active = Boolean(c.on) && (c.until === 'off' || c.date === todayInMaine());
  return {
    closed: active,
    until: c.until === 'off' ? 'off' : 'today',
    message: active ? (c.message || DEFAULT_MESSAGE) : '',
    savedMessage: c.message || '',
  };
}

function set({ on, until, message }) {
  const value = {
    on: Boolean(on),
    until: until === 'off' ? 'off' : 'today',
    date: todayInMaine(),
    message: typeof message === 'string' ? message.trim().slice(0, 160) : '',
  };
  db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .run('closure', JSON.stringify(value));
  return current();
}

module.exports = { current, set, DEFAULT_MESSAGE };
