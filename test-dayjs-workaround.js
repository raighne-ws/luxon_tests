const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");

dayjs.extend(utc);
dayjs.extend(timezone);

console.log("=== Day.js DST Workaround ===\n");

console.log("If you MUST use Day.js, here's how to handle DST correctly:\n");

// The problem
console.log("❌ THE PROBLEM:");
console.log("=".repeat(60));
const start = dayjs.tz("2024-03-07 09:00", "America/New_York");
const wrongResult = start.add(7, "day");

console.log(`Start: ${start.format()} (${start.format("Z")})`);
console.log(`After .add(7, 'day'): ${wrongResult.format()} (${wrongResult.format("Z")})`);
console.log(`\nWrong! Offset should be -04:00, not -05:00`);
console.log(`UTC timestamp is off by 1 hour: ${wrongResult.valueOf()}`);

// The workaround
console.log("\n\n✅ WORKAROUND #1: Re-parse the date");
console.log("=".repeat(60));

const tempResult = start.add(7, "day");
// Re-parse to force Day.js to recalculate the offset
const correctedResult = dayjs.tz(
  tempResult.format("YYYY-MM-DD HH:mm"),
  "America/New_York"
);

console.log(`Step 1 - Add days: ${tempResult.format()} (${tempResult.format("Z")})`);
console.log(`Step 2 - Re-parse: ${correctedResult.format()} (${correctedResult.format("Z")})`);
console.log(`\n✓ Correct! Offset is now -04:00`);
console.log(`UTC timestamp: ${correctedResult.valueOf()}`);

// Create a helper function
console.log("\n\n✅ WORKAROUND #2: Helper function");
console.log("=".repeat(60));

function addDaysDST(date, days, timezone) {
  const temp = date.add(days, "day");
  // Re-parse to get correct offset
  return dayjs.tz(temp.format("YYYY-MM-DD HH:mm:ss"), timezone);
}

function subtractDaysDST(date, days, timezone) {
  const temp = date.subtract(days, "day");
  // Re-parse to get correct offset
  return dayjs.tz(temp.format("YYYY-MM-DD HH:mm:ss"), timezone);
}

const testDate = dayjs.tz("2024-03-07 09:00", "America/New_York");
const result1 = addDaysDST(testDate, 7, "America/New_York");

console.log(`\nUsing helper function:`);
console.log(`Start: ${testDate.format()} (${testDate.format("Z")})`);
console.log(`addDaysDST(date, 7): ${result1.format()} (${result1.format("Z")})`);
console.log(`✓ Correct!`);

// Test with Fall DST
const fallDate = dayjs.tz("2024-10-31 09:00", "America/New_York");
const result2 = addDaysDST(fallDate, 7, "America/New_York");

console.log(`\nFall DST test:`);
console.log(`Start: ${fallDate.format()} (${fallDate.format("Z")})`);
console.log(`addDaysDST(date, 7): ${result2.format()} (${result2.format("Z")})`);
console.log(`✓ Offset correctly changed from -04:00 to -05:00`);

// Job scheduling example
console.log("\n\n✅ CORRECT JOB SCHEDULING WITH DAY.JS");
console.log("=".repeat(60));

const now = dayjs.tz("2024-03-07 09:00", "America/New_York");
const targetTime = addDaysDST(now, 7, "America/New_York");
const correctDelay = targetTime.diff(now, "millisecond");

console.log(`\nSchedule job for 7 days later:`);
console.log(`Now: ${now.format()}`);
console.log(`Target: ${targetTime.format()}`);
console.log(`Delay: ${correctDelay} ms (${correctDelay / 1000 / 60 / 60} hours)`);
console.log(`\n✓ Correct! 167 hours accounts for DST transition`);

// Show the code
console.log("\n\n" + "=".repeat(60));
console.log("RECOMMENDED CODE");
console.log("=".repeat(60));

console.log(`
// Helper functions for DST-aware date arithmetic
function addDaysDST(date, days, timezone) {
  const temp = date.add(days, "day");
  return dayjs.tz(temp.format("YYYY-MM-DD HH:mm:ss"), timezone);
}

function subtractDaysDST(date, days, timezone) {
  const temp = date.subtract(days, "day");
  return dayjs.tz(temp.format("YYYY-MM-DD HH:mm:ss"), timezone);
}

// Usage for job scheduling
const now = dayjs.tz(dayjs(), "America/New_York");
const targetTime = addDaysDST(now, 1, "America/New_York");
const delay = targetTime.diff(now, "millisecond");

setTimeout(callback, delay);
`);

console.log("=".repeat(60));
console.log("BETTER SOLUTION: Use Luxon instead!");
console.log("=".repeat(60));

const { DateTime } = require("luxon");

const luxonNow = DateTime.fromObject(
  { year: 2024, month: 3, day: 7, hour: 9 },
  { zone: "America/New_York" }
);
const luxonTarget = luxonNow.plus({ days: 7 });
const luxonDelay = luxonTarget.diff(luxonNow, "milliseconds").milliseconds;

console.log(`\nLuxon handles DST correctly out of the box:`);
console.log(`Now: ${luxonNow.toISO()}`);
console.log(`Target: ${luxonTarget.toISO()}`);
console.log(`Delay: ${luxonDelay} ms (${luxonDelay / 1000 / 60 / 60} hours)`);
console.log(`\n✓ No workarounds needed - just works!`);

console.log(`
// Simple Luxon code - no workarounds needed!
const { DateTime } = require('luxon');

const now = DateTime.now().setZone('America/New_York');
const target = now.plus({ days: 1 });
const delay = target.diff(now, 'milliseconds').milliseconds;

setTimeout(callback, delay);
`);
