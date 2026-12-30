export function greeting(name, shout = false) {
  const who = String(name || '').trim() || 'there';
  const text = `Hello, ${who}!`;
  return shout ? text.toUpperCase() : text;
}
