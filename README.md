# DST Testing: Luxon vs Day.js

This project demonstrates how different JavaScript date libraries handle Daylight Saving Time (DST) transitions, with a focus on job scheduling and delayed execution.

## Files

### Luxon Tests (✅ Recommended)

1. **test-dst-add-subtract.js** - Tests adding/subtracting days across DST transitions
   - Shows Luxon preserves local clock time correctly
   - Demonstrates proper offset changes (-05:00 ↔ -04:00)

2. **test-dst-diff.js** - Tests diff calculations across DST transitions
   - Spring Forward: 23 hours between same local times
   - Fall Back: 25 hours between same local times
   - Correctly calculates absolute elapsed time

3. **test-dst-job-scheduling.js** - Demonstrates correct job scheduling with Luxon
   - Shows the difference between absolute time (hours) and calendar time (days)
   - Explains how to calculate correct delays for `setTimeout()`

### Day.js Tests (⚠️ Has Issues)

4. **test-dayjs-dst.js** - Basic Day.js DST tests
   - Shows Day.js basic functionality
   - Reveals offset handling issues

5. **test-dayjs-dst-issue.js** - Detailed investigation of Day.js DST bug
   - **CRITICAL**: Day.js does NOT update timezone offsets when adding/subtracting days
   - Results in 1-hour errors in job scheduling across DST transitions
   - Compares with Luxon to show correct behavior

6. **test-dayjs-workaround.js** - Workaround for Day.js DST issues
   - Provides helper functions to fix Day.js DST handling
   - Re-parses dates after arithmetic to get correct offsets
   - Still recommends using Luxon instead

## Key Findings

### The Problem

When scheduling jobs across DST transitions using `setTimeout()`:

```javascript
// ❌ WRONG - Will execute at wrong local time
const delay = 24 * 60 * 60 * 1000; // Always 24 hours
setTimeout(callback, delay);
```

**Result across DST:**
- Spring Forward: Job runs 1 hour LATE (e.g., 8 AM instead of 7 AM)
- Fall Back: Job runs 1 hour EARLY (e.g., 6 AM instead of 7 AM)

### Day.js Specific Issue

Day.js has a critical bug:

```javascript
const start = dayjs.tz("2024-03-07 09:00", "America/New_York"); // -05:00
const result = start.add(7, "day"); // Still -05:00 ❌ WRONG!
// Should be -04:00 because DST started on March 10
```

This results in **incorrect UTC timestamps** and **wrong job execution times**.

## Solutions

### Solution 1: Use Luxon (Recommended)

```javascript
const { DateTime } = require('luxon');

const now = DateTime.now().setZone('America/New_York');
const target = now.plus({ days: 1 }); // Preserves local time, adjusts offset
const delay = target.diff(now, 'milliseconds').milliseconds;

setTimeout(callback, delay); // ✅ Correct across DST
```

**Why Luxon?**
- Automatically adjusts timezone offsets
- Correctly handles DST transitions
- No workarounds needed
- Clear API for both calendar and absolute time

### Solution 2: Day.js with Workaround

If you must use Day.js:

```javascript
const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const timezone = require('dayjs/plugin/timezone');

dayjs.extend(utc);
dayjs.extend(timezone);

function addDaysDST(date, days, timezone) {
  const temp = date.add(days, 'day');
  // Re-parse to force offset recalculation
  return dayjs.tz(temp.format('YYYY-MM-DD HH:mm:ss'), timezone);
}

const now = dayjs.tz(dayjs(), 'America/New_York');
const target = addDaysDST(now, 1, 'America/New_York');
const delay = target.diff(now, 'millisecond');

setTimeout(callback, delay); // ✅ Correct with workaround
```

### Solution 3: Use Cron for Recurring Jobs

For recurring scheduled tasks, use cron instead of chaining `setTimeout()`:

```javascript
// Using node-cron
const cron = require('node-cron');

// Runs at 7:00 AM every day, correctly handles DST
cron.schedule('0 7 * * *', () => {
  console.log('Running at 7 AM local time');
});
```

Cron uses local time by default, so it automatically handles DST correctly.

## Running the Tests

```bash
# Install dependencies
npm install

# Run Luxon tests
node test-dst-add-subtract.js
node test-dst-diff.js
node test-dst-job-scheduling.js

# Run Day.js tests
node test-dayjs-dst.js
node test-dayjs-dst-issue.js
node test-dayjs-workaround.js
```

## Summary

| Feature | Luxon | Day.js |
|---------|-------|--------|
| DST Offset Updates | ✅ Automatic | ❌ No (needs workaround) |
| Calendar Arithmetic | ✅ `.plus({ days: N })` | ⚠️ `.add(N, 'day')` (buggy) |
| Absolute Time Arithmetic | ✅ `.plus({ hours: N })` | ✅ `.add(N, 'hour')` |
| Diff Calculations | ✅ Correct | ✅ Correct |
| Job Scheduling | ✅ Works out of box | ⚠️ Needs workaround |
| Ease of Use | ✅ Straightforward | ⚠️ Requires extra care |

## Recommendation

**Use Luxon** for any application that:
- Schedules jobs or delayed tasks
- Works with timezones
- Performs date arithmetic across DST transitions
- Requires reliable DST handling

Day.js is lighter weight but has fundamental issues with DST that require workarounds and extra vigilance.

## DST Transition Dates (America/New_York)

- **2024 Spring Forward**: March 10, 2024 at 2:00 AM → 3:00 AM
- **2024 Fall Back**: November 3, 2024 at 2:00 AM → 1:00 AM

During these transitions:
- Spring: Same local time = 23 hours of absolute time
- Fall: Same local time = 25 hours of absolute time
