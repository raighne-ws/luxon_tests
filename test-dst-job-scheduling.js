const { DateTime } = require("luxon");

console.log("=== DST Impact on Job Scheduling ===\n");

// Scenario: Schedule a job to run "24 hours from now"
// But "now" is right before DST transition

console.log("SCENARIO 1: Schedule job for '24 hours later' across Fall DST");
console.log("================================================================");

const jobScheduledAt = DateTime.fromObject(
  { year: 2024, month: 11, day: 2, hour: 7, minute: 0 },
  { zone: "America/New_York" }
);

// Method 1: Add duration (absolute time - this is what setTimeout does)
const jobExecutesAbsolute = jobScheduledAt.plus({ hours: 24 });

// Method 2: Add to same local time next day (calendar time)
const jobExecutesCalendar = jobScheduledAt.plus({ days: 1 });

console.log(`Job scheduled at: ${jobScheduledAt.toISO()}`);
console.log(`  Local time: ${jobScheduledAt.toFormat("fff")}`);
console.log(`  Offset: UTC${jobScheduledAt.toFormat("ZZ")}`);
console.log("");

console.log("METHOD 1: Using absolute duration (24 hours = 86400000 ms)");
console.log("  This is what setTimeout(callback, 24*60*60*1000) does");
console.log(`  Job executes at: ${jobExecutesAbsolute.toISO()}`);
console.log(`    Local time: ${jobExecutesAbsolute.toFormat("fff")}`);
console.log(`    ⚠️  Problem: Executes at 8:00 AM, not 7:00 AM!`);
console.log("");

console.log("METHOD 2: Using calendar duration (1 day)");
console.log("  This is what cron '0 7 * * *' does");
console.log(`  Job executes at: ${jobExecutesCalendar.toISO()}`);
console.log(`    Local time: ${jobExecutesCalendar.toFormat("fff")}`);
console.log(`    ✓ Correct: Executes at 7:00 AM as expected`);
console.log(
  `    But absolute duration: ${jobExecutesCalendar.diff(jobScheduledAt, "hours").hours} hours`
);
console.log("");

console.log("SCENARIO 2: Schedule job across Spring DST");
console.log("================================================================");

const springJobScheduledAt = DateTime.fromObject(
  { year: 2024, month: 3, day: 9, hour: 7, minute: 0 },
  { zone: "America/New_York" }
);

const springJobAbsolute = springJobScheduledAt.plus({ hours: 24 });
const springJobCalendar = springJobScheduledAt.plus({ days: 1 });

console.log(`Job scheduled at: ${springJobScheduledAt.toISO()}`);
console.log(`  Local time: ${springJobScheduledAt.toFormat("fff")}`);
console.log("");

console.log("METHOD 1: Using absolute duration (24 hours)");
console.log(`  Job executes at: ${springJobAbsolute.toISO()}`);
console.log(`    Local time: ${springJobAbsolute.toFormat("fff")}`);
console.log(`    ⚠️  Problem: Executes at 6:00 AM, not 7:00 AM!`);
console.log("");

console.log("METHOD 2: Using calendar duration (1 day)");
console.log(`  Job executes at: ${springJobCalendar.toISO()}`);
console.log(`    Local time: ${springJobCalendar.toFormat("fff")}`);
console.log(`    ✓ Correct: Executes at 7:00 AM as expected`);
console.log(
  `    But absolute duration: ${springJobCalendar.diff(springJobScheduledAt, "hours").hours} hours`
);
console.log("");

console.log("REAL-WORLD IMPLICATIONS");
console.log("================================================================");
console.log("");

console.log("❌ WRONG: Using milliseconds for 'tomorrow same time'");
console.log("   const delay = 24 * 60 * 60 * 1000;");
console.log("   setTimeout(callback, delay);");
console.log("   → Will execute at WRONG local time across DST");
console.log("");

console.log("✅ CORRECT: Calculate target time, then get milliseconds");
console.log("   const now = DateTime.now().setZone('America/New_York');");
console.log("   const target = now.plus({ days: 1 });");
console.log("   const delay = target.diff(now, 'milliseconds').milliseconds;");
console.log("   setTimeout(callback, delay);");
console.log("   → Will execute at correct local time");
console.log("");

// Practical example with actual numbers
console.log("PRACTICAL EXAMPLE");
console.log("================================================================");
console.log("");

const now = DateTime.fromObject(
  { year: 2024, month: 11, day: 2, hour: 22, minute: 0 },
  { zone: "America/New_York" }
);

const tomorrowSameTime = now.plus({ days: 1 });
const correctDelay = tomorrowSameTime.diff(now, "milliseconds").milliseconds;
const wrongDelay = 24 * 60 * 60 * 1000;

console.log(`Current time: ${now.toFormat("fff")}`);
console.log(`Want to run at: ${tomorrowSameTime.toFormat("fff")}`);
console.log("");
console.log(`❌ Wrong delay: ${wrongDelay} ms (24 hours)`);
console.log(
  `   Would execute at: ${now.plus({ milliseconds: wrongDelay }).toFormat("fff")}`
);
console.log("");
console.log(`✅ Correct delay: ${correctDelay} ms (25 hours this time!)`);
console.log(
  `   Would execute at: ${now.plus({ milliseconds: correctDelay }).toFormat("fff")}`
);
console.log("");

console.log("KEY TAKEAWAYS");
console.log("================================================================");
console.log("1. setTimeout() uses ABSOLUTE time (milliseconds)");
console.log("2. If you want to run 'tomorrow at same local time':");
console.log("   - DON'T use: 24 * 60 * 60 * 1000");
console.log("   - DO use: Calculate target DateTime, then get diff in ms");
console.log("3. Cron jobs use LOCAL time (correct behavior for recurring tasks)");
console.log("4. Database scheduled tasks: Check your scheduler's behavior!");
console.log(
  "5. For recurring 'every 24 hours', use cron not setTimeout chains"
);
