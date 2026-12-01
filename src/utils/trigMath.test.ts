import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTriangleMetrics,
  formatDecimalId,
  getSpecialAnglesTable,
  gradeQuiz,
  isNumericAnswerCorrect,
  isSideMatchingCorrect,
  parseMathInput,
  pickRandomQuizQuestions,
} from './trigMath';
import type { QuizQuestion } from '../types/mpi';

test('calculateTriangleMetrics computes 30-60-90 triangle accurately for vertex A', () => {
  const m = calculateTriangleMetrics(30, 10, 'A');
  assert.equal(m.thetaDeg, 30);
  assert.equal(m.angleADeg, 30);
  assert.equal(m.angleBDeg, 60);
  assert.equal(m.depanSideName, 'BC');
  assert.equal(m.sampingSideName, 'AC');
  assert.ok(Math.abs(m.depanLength - 5) < 1e-6);
  assert.ok(Math.abs(m.sampingLength - 5 * Math.sqrt(3)) < 1e-6);
  assert.ok(Math.abs(m.sin - 0.5) < 1e-6);
  assert.ok(Math.abs(m.csc - 2) < 1e-6);
});

test('calculateTriangleMetrics swaps depan and samping when reference vertex moves to B', () => {
  const m = calculateTriangleMetrics(60, 10, 'B');
  assert.equal(m.refVertex, 'B');
  assert.equal(m.angleBDeg, 60);
  assert.equal(m.angleADeg, 30);
  assert.equal(m.depanSideName, 'AC');
  assert.equal(m.sampingSideName, 'BC');
  assert.ok(Math.abs(m.sin - Math.sqrt(3) / 2) < 1e-6);
  assert.ok(Math.abs(m.cos - 0.5) < 1e-6);
});

test('parseMathInput and isNumericAnswerCorrect support decimals, Indonesian commas, and fractions', () => {
  assert.equal(parseMathInput('3/5'), 0.6);
  assert.equal(parseMathInput('0,75'), 0.75);
  assert.equal(parseMathInput(' 12.5 '), 12.5);
  assert.equal(parseMathInput('5/0'), null);
  assert.equal(parseMathInput('abc'), null);

  assert.equal(isNumericAnswerCorrect('3/5', 0.6), true);
  assert.equal(isNumericAnswerCorrect('0,6', 0.6), true);
  assert.equal(isNumericAnswerCorrect('0,866', Math.sqrt(3) / 2, 0.01), true);
  assert.equal(isNumericAnswerCorrect('0.4', 0.6), false);
});

test('formatDecimalId uses Indonesian comma decimal formatting', () => {
  assert.equal(formatDecimalId(0.5, 2), '0,50');
  assert.equal(formatDecimalId(1 / 0, 2), 'tidak terdefinisi');
});

test('getSpecialAnglesTable marks tan 90 as tidak terdefinisi', () => {
  const rows = getSpecialAnglesTable();
  assert.equal(rows.length, 5);
  const row90 = rows.find((r) => r.angleDeg === 90);
  assert.ok(row90);
  assert.equal(row90.tanApprox, 'tidak terdefinisi');
  assert.ok(row90.tanLatex.includes('tidak terdefinisi'));
});

test('isSideMatchingCorrect verifies all three side assignments', () => {
  const correct = { AB: 'miring', BC: 'depan', AC: 'samping' } as const;
  assert.equal(
    isSideMatchingCorrect({ AB: 'miring', BC: 'depan', AC: 'samping' }, { ...correct }),
    true
  );
  assert.equal(
    isSideMatchingCorrect({ AB: 'miring', BC: 'samping', AC: 'depan' }, { ...correct }),
    false
  );
});

test('pickRandomQuizQuestions returns exact count of unique questions', () => {
  const mockBank: QuizQuestion[] = Array.from({ length: 20 }, (_, i) => ({
    id: `q${i + 1}`,
    objectiveId: 'tp1',
    subtopicLabel: 'Identifikasi Sisi',
    remedialSection: 'materi',
    prompt: `Soal ${i + 1}`,
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'B' },
    ],
    correctOptionId: 'a',
    explanation: 'Penjelasan',
  }));

  const picked = pickRandomQuizQuestions(mockBank, 10, () => 0.42);
  assert.equal(picked.length, 10);
  const ids = new Set(picked.map((q) => q.id));
  assert.equal(ids.size, 10);
});

test('gradeQuiz computes KKTP 75 pass/remedial and weak objectives accurately', () => {
  const questions: QuizQuestion[] = [
    {
      id: 'q1',
      objectiveId: 'tp1',
      subtopicLabel: 'Identifikasi Sisi',
      remedialSection: 'materi',
      prompt: 'P1',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      correctOptionId: 'a',
      explanation: 'E1',
    },
    {
      id: 'q2',
      objectiveId: 'tp3',
      subtopicLabel: 'Sudut Istimewa',
      remedialSection: 'materi',
      prompt: 'P2',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      correctOptionId: 'b',
      explanation: 'E2',
    },
    {
      id: 'q3',
      objectiveId: 'tp4',
      subtopicLabel: 'Aplikasi Vokasi',
      remedialSection: 'contoh',
      prompt: 'P3',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      correctOptionId: 'a',
      explanation: 'E3',
    },
    {
      id: 'q4',
      objectiveId: 'tp4',
      subtopicLabel: 'Aplikasi Vokasi',
      remedialSection: 'contoh',
      prompt: 'P4',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }],
      correctOptionId: 'a',
      explanation: 'E4',
    },
  ];

  // 3/4 = 75 -> passed KKTP
  const passResult = gradeQuiz(questions, { q1: 'a', q2: 'a', q3: 'a', q4: 'a' });
  assert.equal(passResult.score, 75);
  assert.equal(passResult.passedKKTP, true);
  assert.equal(passResult.recommendationType, 'pengayaan');
  assert.equal(passResult.weakObjectives.length, 1);
  assert.equal(passResult.weakObjectives[0].objectiveId, 'tp3');

  // 2/4 = 50 -> remedial
  const failResult = gradeQuiz(questions, { q1: 'a', q2: 'a', q3: 'b', q4: 'a' });
  assert.equal(failResult.score, 50);
  assert.equal(failResult.passedKKTP, false);
  assert.equal(failResult.recommendationType, 'remedial');
});
