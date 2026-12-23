import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCourseProgress, resolveOrderPlan } from '../src/lib/progress-logic';

const SAMPLE_LESSONS = [
  { id: 'l1', slug: 'u1', ord: 1, title: 'Урок 1', isFree: true },
  { id: 'l2', slug: 'u2', ord: 2, title: 'Урок 2', isFree: true },
  { id: 'l3', slug: 'u3', ord: 3, title: 'Урок 3', isFree: true },
  { id: 'l6', slug: 'u6', ord: 6, title: 'Урок 6', isFree: false },
];

test('computeCourseProgress calculates percent and next unfinished lesson', () => {
  const empty = computeCourseProgress(SAMPLE_LESSONS, [], false);
  assert.equal(empty.totalCount, 3);
  assert.equal(empty.completedCount, 0);
  assert.equal(empty.percent, 0);
  assert.equal(empty.nextLesson?.ord, 1);

  const partial = computeCourseProgress(
    SAMPLE_LESSONS,
    [
      { lessonId: 'l1', status: 'done' },
      { lessonId: 'l3', status: 'done' },
    ],
    false
  );
  assert.equal(partial.completedCount, 2);
  assert.equal(partial.percent, 67);
  assert.equal(partial.nextLesson?.ord, 2);

  const allFreeDone = computeCourseProgress(
    SAMPLE_LESSONS,
    [
      { lessonId: 'l1', status: 'done' },
      { lessonId: 'l2', status: 'done' },
      { lessonId: 'l3', status: 'done' },
    ],
    false
  );
  assert.equal(allFreeDone.percent, 100);
  assert.equal(allFreeDone.nextLesson, null);

  const withCourse = computeCourseProgress(
    SAMPLE_LESSONS,
    [
      { lessonId: 'l1', status: 'done' },
      { lessonId: 'l2', status: 'done' },
      { lessonId: 'l3', status: 'done' },
    ],
    true
  );
  assert.equal(withCourse.totalCount, 4);
  assert.equal(withCourse.percent, 75);
  assert.equal(withCourse.nextLesson?.ord, 6);
});

test('resolveOrderPlan maps course and library safely', () => {
  assert.equal(resolveOrderPlan('course').amount, 4990);
  assert.equal(resolveOrderPlan('library').amount, 990);
  assert.equal(resolveOrderPlan('unknown').plan, 'course');
});
