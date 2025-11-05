const { DateTime } = require('luxon');

console.log('=== DST Transition Tests: Diff Calculations ===\n');

// Test 1: Diff across Spring DST transition (Spring Forward)
// Day 1: March 9, 2024 at 7:00 AM (before DST)
// Day 2: March 10, 2024 at 7:00 AM (after DST - actually crosses the transition)
console.log('Test 1: Diff across Spring DST transition (Day 1 to Day 2)');
console.log('-------------------------------------------------------');

const day1SpringBefore = DateTime.fromObject(
  { year: 2024, month: 3, day: 9, hour: 7 },
  { zone: 'America/New_York' }
);

const day2SpringAfter = DateTime.fromObject(
  { year: 2024, month: 3, day: 10, hour: 7 },
  { zone: 'America/New_York' }
);

const diffSpring = day2SpringAfter.diff(day1SpringBefore, ['days', 'hours', 'minutes']);
const diffSpringMinutes = day2SpringAfter.diff(day1SpringBefore, 'minutes');
const diffSpringHours = day2SpringAfter.diff(day1SpringBefore, 'hours');

console.log(`Day 1: ${day1SpringBefore.toISO()} (${day1SpringBefore.toFormat('fff')})`);
console.log(`       Offset: UTC${day1SpringBefore.toFormat('ZZ')}, DST: ${day1SpringBefore.isInDST}`);
console.log(`Day 2: ${day2SpringAfter.toISO()} (${day2SpringAfter.toFormat('fff')})`);
console.log(`       Offset: UTC${day2SpringAfter.toFormat('ZZ')}, DST: ${day2SpringAfter.isInDST}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffSpringMinutes.minutes} minutes`);
console.log(`  - In hours: ${diffSpringHours.hours} hours`);
console.log(`  - Detailed: ${diffSpring.days} days, ${diffSpring.hours} hours, ${diffSpring.minutes} minutes`);
console.log(`  - Note: Only 23 hours elapsed due to Spring Forward (2 AM → 3 AM)`);
console.log('');

// Test 2: Diff with one week span across Spring DST
console.log('Test 2: Diff one week across Spring DST transition');
console.log('-------------------------------------------------------');

const weekBeforeSpring = DateTime.fromObject(
  { year: 2024, month: 3, day: 7, hour: 7 },
  { zone: 'America/New_York' }
);

const weekAfterSpring = DateTime.fromObject(
  { year: 2024, month: 3, day: 14, hour: 7 },
  { zone: 'America/New_York' }
);

const diffWeekSpring = weekAfterSpring.diff(weekBeforeSpring, ['days', 'hours', 'minutes']);
const diffWeekSpringMinutes = weekAfterSpring.diff(weekBeforeSpring, 'minutes');

console.log(`Day 1: ${weekBeforeSpring.toISO()} (${weekBeforeSpring.toFormat('fff')})`);
console.log(`       Offset: UTC${weekBeforeSpring.toFormat('ZZ')}, DST: ${weekBeforeSpring.isInDST}`);
console.log(`Day 2: ${weekAfterSpring.toISO()} (${weekAfterSpring.toFormat('fff')})`);
console.log(`       Offset: UTC${weekAfterSpring.toFormat('ZZ')}, DST: ${weekAfterSpring.isInDST}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffWeekSpringMinutes.minutes} minutes (${diffWeekSpringMinutes.minutes / 60} hours)`);
console.log(`  - Detailed: ${diffWeekSpring.days} days, ${diffWeekSpring.hours} hours`);
console.log(`  - Note: 7 days but only 167 hours (7×24 - 1) due to Spring Forward`);
console.log('');

// Test 3: Diff across Fall DST transition (Fall Back)
// Day 1: November 2, 2024 at 7:00 AM (before DST ends)
// Day 2: November 3, 2024 at 7:00 AM (after DST ends)
console.log('Test 3: Diff across Fall DST transition (Day 1 to Day 2)');
console.log('-------------------------------------------------------');

const day1FallBefore = DateTime.fromObject(
  { year: 2024, month: 11, day: 2, hour: 7 },
  { zone: 'America/New_York' }
);

const day2FallAfter = DateTime.fromObject(
  { year: 2024, month: 11, day: 3, hour: 7 },
  { zone: 'America/New_York' }
);

const diffFall = day2FallAfter.diff(day1FallBefore, ['days', 'hours', 'minutes']);
const diffFallMinutes = day2FallAfter.diff(day1FallBefore, 'minutes');
const diffFallHours = day2FallAfter.diff(day1FallBefore, 'hours');

console.log(`Day 1: ${day1FallBefore.toISO()} (${day1FallBefore.toFormat('fff')})`);
console.log(`       Offset: UTC${day1FallBefore.toFormat('ZZ')}, DST: ${day1FallBefore.isInDST}`);
console.log(`Day 2: ${day2FallAfter.toISO()} (${day2FallAfter.toFormat('fff')})`);
console.log(`       Offset: UTC${day2FallAfter.toFormat('ZZ')}, DST: ${day2FallAfter.isInDST}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffFallMinutes.minutes} minutes`);
console.log(`  - In hours: ${diffFallHours.hours} hours`);
console.log(`  - Detailed: ${diffFall.days} days, ${diffFall.hours} hours, ${diffFall.minutes} minutes`);
console.log(`  - Note: 25 hours elapsed due to Fall Back (2 AM → 1 AM)`);
console.log('');

// Test 4: Diff with one week span across Fall DST
console.log('Test 4: Diff one week across Fall DST transition');
console.log('-------------------------------------------------------');

const weekBeforeFall = DateTime.fromObject(
  { year: 2024, month: 10, day: 31, hour: 7 },
  { zone: 'America/New_York' }
);

const weekAfterFall = DateTime.fromObject(
  { year: 2024, month: 11, day: 7, hour: 7 },
  { zone: 'America/New_York' }
);

const diffWeekFall = weekAfterFall.diff(weekBeforeFall, ['days', 'hours', 'minutes']);
const diffWeekFallMinutes = weekAfterFall.diff(weekBeforeFall, 'minutes');

console.log(`Day 1: ${weekBeforeFall.toISO()} (${weekBeforeFall.toFormat('fff')})`);
console.log(`       Offset: UTC${weekBeforeFall.toFormat('ZZ')}, DST: ${weekBeforeFall.isInDST}`);
console.log(`Day 2: ${weekAfterFall.toISO()} (${weekAfterFall.toFormat('fff')})`);
console.log(`       Offset: UTC${weekAfterFall.toFormat('ZZ')}, DST: ${weekAfterFall.isInDST}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffWeekFallMinutes.minutes} minutes (${diffWeekFallMinutes.minutes / 60} hours)`);
console.log(`  - Detailed: ${diffWeekFall.days} days, ${diffWeekFall.hours} hours`);
console.log(`  - Note: 7 days but 169 hours (7×24 + 1) due to Fall Back`);
console.log('');

// Test 5: Comparing no DST transition period
console.log('Test 5: Diff without DST transition (for comparison)');
console.log('-------------------------------------------------------');

const summerDay1 = DateTime.fromObject(
  { year: 2024, month: 7, day: 1, hour: 7 },
  { zone: 'America/New_York' }
);

const summerDay2 = DateTime.fromObject(
  { year: 2024, month: 7, day: 2, hour: 7 },
  { zone: 'America/New_York' }
);

const diffSummer = summerDay2.diff(summerDay1, ['days', 'hours', 'minutes']);
const diffSummerMinutes = summerDay2.diff(summerDay1, 'minutes');

console.log(`Day 1: ${summerDay1.toISO()} (${summerDay1.toFormat('fff')})`);
console.log(`Day 2: ${summerDay2.toISO()} (${summerDay2.toFormat('fff')})`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffSummerMinutes.minutes} minutes`);
console.log(`  - Detailed: ${diffSummer.days} days, ${diffSummer.hours} hours`);
console.log(`  - Note: Exactly 24 hours (1440 minutes) as expected`);
console.log('');

// Summary
console.log('=== Key Observations ===');
console.log('When calculating diff() across DST transitions:');
console.log('- Spring Forward: Same local time = 23 hours (1380 minutes) elapsed');
console.log('- Fall Back: Same local time = 25 hours (1500 minutes) elapsed');
console.log('- Luxon correctly handles absolute time differences');
console.log('- Use .diff() to get accurate elapsed time across DST boundaries');
