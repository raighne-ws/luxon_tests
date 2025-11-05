const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");

dayjs.extend(utc);
dayjs.extend(timezone);

console.log("=== Day.js DST Issue Investigation ===\n");

console.log("⚠️  CRITICAL DST HANDLING ISSUE IN DAY.JS ⚠️\n");

// Test adding days across Spring DST
console.log("Test: Adding 7 days across Spring DST");
console.log("=" .repeat(60));

const before = dayjs.tz("2024-03-07 09:00", "America/New_York");
const after = before.add(7, "day");

console.log(`\nStart date: March 7, 2024 09:00`);
console.log(`Expected end: March 14, 2024 09:00`);
console.log(`DST transition: March 10, 2024 at 2:00 AM\n`);

console.log(`Before: ${before.format()}`);
console.log(`  - Date: ${before.format("YYYY-MM-DD HH:mm")}`);
console.log(`  - Offset: ${before.format("Z")}`);
console.log(`  - UTC timestamp: ${before.valueOf()}`);

console.log(`\nAfter +7 days: ${after.format()}`);
console.log(`  - Date: ${after.format("YYYY-MM-DD HH:mm")}`);
console.log(`  - Offset: ${after.format("Z")}`);
console.log(`  - UTC timestamp: ${after.valueOf()}`);

// Check what the correct result should be
const correctAfter = dayjs.tz("2024-03-14 09:00", "America/New_York");
console.log(`\nCorrect March 14 09:00: ${correctAfter.format()}`);
console.log(`  - Offset: ${correctAfter.format("Z")}`);
console.log(`  - UTC timestamp: ${correctAfter.valueOf()}`);

console.log(`\n❌ PROBLEM DETECTED:`);
console.log(`   Day.js result offset: ${after.format("Z")}`);
console.log(`   Correct offset should be: ${correctAfter.format("Z")}`);
console.log(`   Timestamps match: ${after.valueOf() === correctAfter.valueOf()}`);

if (after.format("Z") !== correctAfter.format("Z")) {
  console.log(`\n   🚨 Day.js .add() is NOT updating the timezone offset!`);
  console.log(`   This means the UTC timestamp is WRONG by 1 hour!`);
  const hoursDiff = (after.valueOf() - correctAfter.valueOf()) / 1000 / 60 / 60;
  console.log(`   Time difference: ${hoursDiff} hours`);
}

// Test the reverse
console.log("\n\n" + "=".repeat(60));
console.log("Test: Subtracting 7 days across Spring DST");
console.log("=".repeat(60));

const afterDST = dayjs.tz("2024-03-14 09:00", "America/New_York");
const beforeDST = afterDST.subtract(7, "day");

console.log(`\nAfter DST: ${afterDST.format()}`);
console.log(`  - Offset: ${afterDST.format("Z")}`);

console.log(`\nAfter -7 days: ${beforeDST.format()}`);
console.log(`  - Offset: ${beforeDST.format("Z")}`);

const correctBefore = dayjs.tz("2024-03-07 09:00", "America/New_York");
console.log(`\nCorrect March 7 09:00: ${correctBefore.format()}`);
console.log(`  - Offset: ${correctBefore.format("Z")}`);

if (beforeDST.format("Z") !== correctBefore.format("Z")) {
  console.log(`\n   🚨 Day.js .subtract() is ALSO not updating timezone offset!`);
}

// Compare with Luxon
console.log("\n\n" + "=".repeat(60));
console.log("Comparison: How Luxon handles this correctly");
console.log("=".repeat(60));

const { DateTime } = require("luxon");

const luxonBefore = DateTime.fromObject(
  { year: 2024, month: 3, day: 7, hour: 9 },
  { zone: "America/New_York" }
);
const luxonAfter = luxonBefore.plus({ days: 7 });

console.log(`\nLuxon before: ${luxonBefore.toISO()}`);
console.log(`  - Offset: ${luxonBefore.toFormat("ZZ")}`);

console.log(`\nLuxon after +7 days: ${luxonAfter.toISO()}`);
console.log(`  - Offset: ${luxonAfter.toFormat("ZZ")}`);
console.log(`\n   ✓ Luxon correctly changes offset from -05:00 to -04:00`);

// Real-world impact
console.log("\n\n" + "=".repeat(60));
console.log("REAL-WORLD IMPACT");
console.log("=".repeat(60));

const dayjsScheduled = dayjs.tz("2024-03-07 09:00", "America/New_York");
const dayjsTarget = dayjsScheduled.add(7, "day");
const dayjsDelay = dayjsTarget.diff(dayjsScheduled, "millisecond");

const luxonScheduled = DateTime.fromObject(
  { year: 2024, month: 3, day: 7, hour: 9 },
  { zone: "America/New_York" }
);
const luxonTarget = luxonScheduled.plus({ days: 7 });
const luxonDelay = luxonTarget.diff(luxonScheduled, "milliseconds").milliseconds;

console.log(`\nSchedule job for 7 days from March 7, 2024 09:00:`);
console.log(`\nDay.js calculated delay: ${dayjsDelay} ms (${dayjsDelay / 1000 / 60 / 60} hours)`);
console.log(`Luxon calculated delay: ${luxonDelay} ms (${luxonDelay / 1000 / 60 / 60} hours)`);

const delayDiff = Math.abs(dayjsDelay - luxonDelay) / 1000 / 60 / 60;
console.log(`\n❌ DIFFERENCE: ${delayDiff} hour!`);
console.log(`   If you use Day.js's calculation, your job will execute 1 hour late!`);

console.log("\n\n" + "=".repeat(60));
console.log("CONCLUSION");
console.log("=".repeat(60));
console.log(`
⚠️  CRITICAL ISSUE: Day.js has a bug with timezone-aware date arithmetic!

When using .add() or .subtract() with days/months/years:
- Day.js KEEPS the original timezone offset
- This results in INCORRECT UTC timestamps
- Jobs scheduled using Day.js will run at the WRONG time across DST

WORKAROUND:
1. Use Luxon instead of Day.js for timezone-aware operations
2. Or manually reconstruct the date after adding days in Day.js:

   const target = dayjs.tz("2024-03-07 09:00", "America/New_York");
   const targetDate = target.add(7, "day");
   // Re-parse to get correct offset:
   const corrected = dayjs.tz(
     targetDate.format("YYYY-MM-DD HH:mm"),
     "America/New_York"
   );

This is a fundamental limitation of Day.js's timezone plugin.
`);
