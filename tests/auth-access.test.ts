import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionCookieValue,
  verifySessionCookieValue,
  sanitizeNextPath,
} from '../src/lib/session';
import { canReadLesson, getLessonBadge } from '../src/lib/access';
import {
  generateLoginCode,
  generateLoginToken,
  verifyBotSecret,
} from '../src/lib/telegram-auth';

test('session cookie signs and verifies properly', () => {
  const secret = 'test-secret-with-more-than-16-chars';
  const now = 1_700_000_000_000;
  const cookie = createSessionCookieValue('user_123', now, secret);

  assert.deepEqual(verifySessionCookieValue(cookie, now + 1000, secret), {
    userId: 'user_123',
  });
  assert.equal(verifySessionCookieValue(cookie, now + 1000, 'wrong-secret-000000'), null);
  assert.equal(verifySessionCookieValue(`${cookie}x`, now + 1000, secret), null);
  assert.equal(verifySessionCookieValue(cookie, now + 31 * 86400 * 1000, secret), null);
  assert.equal(verifySessionCookieValue(undefined, now, secret), null);
});

test('sanitizeNextPath blocks open redirects', () => {
  assert.equal(sanitizeNextPath('/lesson/context-and-stack'), '/lesson/context-and-stack');
  assert.equal(sanitizeNextPath('https://evil.com'), '/account');
  assert.equal(sanitizeNextPath('//evil.com'), '/account');
  assert.equal(sanitizeNextPath('/\\evil'), '/account');
  assert.equal(sanitizeNextPath(null, '/program'), '/program');
});

test('canReadLesson enforces server-side gating rules', () => {
  const lesson1 = { ord: 1, isFree: true, published: true };
  const lesson2 = { ord: 2, isFree: true, published: true };
  const lesson6 = { ord: 6, isFree: false, published: true };
  const draftLesson = { ord: 7, isFree: true, published: false };

  // Гость
  assert.equal(canReadLesson(lesson1, null).allowed, true);
  assert.deepEqual(canReadLesson(lesson2, null), { allowed: false, reason: 'login_required' });
  assert.deepEqual(canReadLesson(lesson6, null), { allowed: false, reason: 'login_required' });

  // Пользователь после входа в Telegram (без платного курса)
  assert.equal(canReadLesson(lesson1, { hasCourse: false }).allowed, true);
  assert.equal(canReadLesson(lesson2, { hasCourse: false }).allowed, true);
  assert.deepEqual(canReadLesson(lesson6, { hasCourse: false }), {
    allowed: false,
    reason: 'course_required',
  });

  // Пользователь с курсом
  assert.equal(canReadLesson(lesson6, { hasCourse: true }).allowed, true);

  // Неопубликованный урок
  assert.deepEqual(canReadLesson(draftLesson, { hasCourse: true }), {
    allowed: false,
    reason: 'unpublished',
  });
});

test('getLessonBadge returns consistent labels', () => {
  assert.equal(getLessonBadge({ ord: 1, isFree: true }).label, 'Открыто без входа');
  assert.equal(getLessonBadge({ ord: 2, isFree: true }).label, 'Бесплатно после входа');
  assert.equal(getLessonBadge({ ord: 6, isFree: false }).label, 'Основной курс');
});

test('telegram auth helpers generate valid codes and verify bot secret', () => {
  const code = generateLoginCode();
  assert.match(code, /^\d{6}$/);

  const token = generateLoginToken();
  assert.ok(token.length >= 24);

  assert.equal(verifyBotSecret('secret-123', 'secret-123'), true);
  assert.equal(verifyBotSecret('secret-124', 'secret-123'), false);
  assert.equal(verifyBotSecret(null, 'secret-123'), false);
});
