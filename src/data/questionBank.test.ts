import test from 'node:test';
import assert from 'node:assert/strict';
import { PRACTICE_QUESTIONS, QUIZ_BANK } from './questionBank';

test('PRACTICE_QUESTIONS has 10 varied questions with valid structure', () => {
  assert.equal(PRACTICE_QUESTIONS.length, 10);
  const ids = new Set(PRACTICE_QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, 10);

  const mcCount = PRACTICE_QUESTIONS.filter((q) => q.type === 'mc').length;
  const fillCount = PRACTICE_QUESTIONS.filter((q) => q.type === 'fill').length;
  const matchCount = PRACTICE_QUESTIONS.filter((q) => q.type === 'match').length;

  assert.ok(mcCount >= 3);
  assert.ok(fillCount >= 3);
  assert.ok(matchCount >= 3);

  for (const q of PRACTICE_QUESTIONS) {
    assert.ok(q.hint.length > 10, `${q.id} should have a helpful hint`);
    assert.ok(q.reinforcement.length > 10, `${q.id} should have reinforcement`);
    if (q.type === 'mc') {
      assert.ok(
        q.options.some((o) => o.id === q.correctOptionId),
        `${q.id} correctOptionId must exist in options`
      );
    } else if (q.type === 'match') {
      assert.equal(q.sides.length, 3);
      const roles = new Set(Object.values(q.correctMapping));
      assert.deepEqual(roles, new Set(['depan', 'samping', 'miring']));
    }
  }
});

test('QUIZ_BANK has at least 20 unique verified questions across all 4 TPs', () => {
  assert.ok(QUIZ_BANK.length >= 20, `Expected >=20 quiz questions, got ${QUIZ_BANK.length}`);
  const ids = new Set(QUIZ_BANK.map((q) => q.id));
  assert.equal(ids.size, QUIZ_BANK.length);

  const objectives = new Set(QUIZ_BANK.map((q) => q.objectiveId));
  assert.deepEqual(objectives, new Set(['tp1', 'tp2', 'tp3', 'tp4']));

  for (const q of QUIZ_BANK) {
    assert.equal(q.options.length, 4, `${q.id} should have 4 options`);
    assert.ok(
      q.options.some((o) => o.id === q.correctOptionId),
      `${q.id} correctOptionId must exist`
    );
    const optTexts = new Set(q.options.map((o) => o.text));
    assert.equal(optTexts.size, 4, `${q.id} options must be distinct`);
    assert.ok(q.explanation.length > 15, `${q.id} must have a detailed explanation`);
  }
});
