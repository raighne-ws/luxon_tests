const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");

dayjs.extend(utc);
dayjs.extend(timezone);

console.log("=== Day.js DST Transition Tests ===\n");

// Test 1: Adding days across Spring DST transition
console.log("Test 1: Adding 7 days across Spring DST transition");
console.log("-------------------------------------------------------");

const beforeSpringDST = dayjs.tz("2024-03-07 09:00", "America/New_York");
const afterAddSpring = beforeSpringDST.add(7, "day");

console.log(`Start:  ${beforeSpringDST.format()}`);
console.log(`        Local: ${beforeSpringDST.format("MMMM D, YYYY [at] h:mm A")}`);
console.log(`        Offset: UTC${beforeSpringDST.format("Z")}`);
console.log(`+7 days: ${afterAddSpring.format()}`);
console.log(`        Local: ${afterAddSpring.format("MMMM D, YYYY [at] h:mm A")}`);
console.log(`        Offset: UTC${afterAddSpring.format("Z")}`);
console.log(`        Clock time preserved: ${beforeSpringDST.format("HH:mm")} → ${afterAddSpring.format("HH:mm")}`);
console.log("");

// Test 2: Subtracting days across Spring DST transition
console.log("Test 2: Subtracting 7 days across Spring DST transition");
console.log("-------------------------------------------------------");

const afterSpringDST = dayjs.tz("2024-03-14 09:00", "America/New_York");
const afterSubtractSpring = afterSpringDST.subtract(7, "day");

console.log(`Start:  ${afterSpringDST.format()}`);
console.log(`        Offset: UTC${afterSpringDST.format("Z")}`);
console.log(`-7 days: ${afterSubtractSpring.format()}`);
console.log(`        Offset: UTC${afterSubtractSpring.format("Z")}`);
console.log(`        Clock time preserved: ${afterSpringDST.format("HH:mm")} → ${afterSubtractSpring.format("HH:mm")}`);
console.log("");

// Test 3: Adding days across Fall DST transition
console.log("Test 3: Adding 7 days across Fall DST transition");
console.log("-------------------------------------------------------");

const beforeFallDST = dayjs.tz("2024-10-31 09:00", "America/New_York");
const afterAddFall = beforeFallDST.add(7, "day");

console.log(`Start:  ${beforeFallDST.format()}`);
console.log(`        Offset: UTC${beforeFallDST.format("Z")}`);
console.log(`+7 days: ${afterAddFall.format()}`);
console.log(`        Offset: UTC${afterAddFall.format("Z")}`);
console.log(`        Clock time preserved: ${beforeFallDST.format("HH:mm")} → ${afterAddFall.format("HH:mm")}`);
console.log("");

// Test 4: Diff across DST transitions
console.log("Test 4: Diff across Spring DST transition (Day 1 to Day 2)");
console.log("-------------------------------------------------------");

const day1Spring = dayjs.tz("2024-03-09 07:00", "America/New_York");
const day2Spring = dayjs.tz("2024-03-10 07:00", "America/New_York");

const diffSpringHours = day2Spring.diff(day1Spring, "hour");
const diffSpringMinutes = day2Spring.diff(day1Spring, "minute");

console.log(`Day 1: ${day1Spring.format()}`);
console.log(`       Offset: UTC${day1Spring.format("Z")}`);
console.log(`Day 2: ${day2Spring.format()}`);
console.log(`       Offset: UTC${day2Spring.format("Z")}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffSpringMinutes} minutes`);
console.log(`  - In hours: ${diffSpringHours} hours`);
console.log(`  - Note: Only 23 hours elapsed due to Spring Forward`);
console.log("");

// Test 5: Diff across Fall DST transition
console.log("Test 5: Diff across Fall DST transition (Day 1 to Day 2)");
console.log("-------------------------------------------------------");

const day1Fall = dayjs.tz("2024-11-02 07:00", "America/New_York");
const day2Fall = dayjs.tz("2024-11-03 07:00", "America/New_York");

const diffFallHours = day2Fall.diff(day1Fall, "hour");
const diffFallMinutes = day2Fall.diff(day1Fall, "minute");

console.log(`Day 1: ${day1Fall.format()}`);
console.log(`       Offset: UTC${day1Fall.format("Z")}`);
console.log(`Day 2: ${day2Fall.format()}`);
console.log(`       Offset: UTC${day2Fall.format("Z")}`);
console.log(`\nDifference:`);
console.log(`  - In minutes: ${diffFallMinutes} minutes`);
console.log(`  - In hours: ${diffFallHours} hours`);
console.log(`  - Note: 25 hours elapsed due to Fall Back`);
console.log("");

// Test 6: Job scheduling with Day.js
console.log("Test 6: Job Scheduling Across DST (Fall DST)");
console.log("-------------------------------------------------------");

const jobScheduled = dayjs.tz("2024-11-02 07:00", "America/New_York");

// Method 1: Add 24 hours (absolute time)
const jobAbsolute = jobScheduled.add(24, "hour");

// Method 2: Add 1 day (calendar time)
const jobCalendar = jobScheduled.add(1, "day");

console.log(`Job scheduled at: ${jobScheduled.format()}`);
console.log(`  Local time: ${jobScheduled.format("MMMM D, YYYY [at] h:mm A")}`);
console.log("");

console.log("METHOD 1: Using absolute duration (24 hours)");
console.log(`  Job executes at: ${jobAbsolute.format()}`);
console.log(`    Local time: ${jobAbsolute.format("MMMM D, YYYY [at] h:mm A")}`);
console.log(`    ⚠️  Clock time: ${jobAbsolute.format("HH:mm")} (not 07:00!)`);
console.log("");

console.log("METHOD 2: Using calendar duration (1 day)");
console.log(`  Job executes at: ${jobCalendar.format()}`);
console.log(`    Local time: ${jobCalendar.format("MMMM D, YYYY [at] h:mm A")}`);
console.log(`    ✓ Clock time: ${jobCalendar.format("HH:mm")} (correct!)`);
console.log(`    Actual duration: ${jobCalendar.diff(jobScheduled, "hour")} hours`);
console.log("");

// Test 7: Calculating correct delay for setTimeout
console.log("Test 7: Calculating Delay for setTimeout");
console.log("-------------------------------------------------------");

const now = dayjs.tz("2024-11-02 22:00", "America/New_York");
const targetTime = now.add(1, "day"); // Tomorrow same time

const wrongDelay = 24 * 60 * 60 * 1000;
const correctDelay = targetTime.diff(now, "millisecond");

console.log(`Current time: ${now.format("MMMM D, YYYY [at] h:mm A")}`);
console.log(`Target time: ${targetTime.format("MMMM D, YYYY [at] h:mm A")}`);
console.log("");
console.log(`❌ Wrong delay: ${wrongDelay} ms (24 hours)`);
console.log(`   Would execute at: ${now.add(wrongDelay, "millisecond").format("MMMM D, YYYY [at] h:mm A")}`);
console.log("");
console.log(`✅ Correct delay: ${correctDelay} ms (${correctDelay / 1000 / 60 / 60} hours)`);
console.log(`   Would execute at: ${now.add(correctDelay, "millisecond").format("MMMM D, YYYY [at] h:mm A")}`);
console.log("");

console.log("=== Summary ===");
console.log("Day.js behaves like Luxon:");
console.log("- .add(N, 'day') preserves local clock time (calendar-based)");
console.log("- .add(N, 'hour') uses absolute time");
console.log("- .diff() calculates absolute elapsed time correctly");
console.log("- For job scheduling, use .add(N, 'day') then .diff() for milliseconds");
