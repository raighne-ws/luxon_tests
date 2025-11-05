const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");

dayjs.extend(utc);
dayjs.extend(timezone);

function calculateOffsetDate({ sourceDateJs, timezone, offsetDays }) {
  const sourceDateTzJs = dayjs.utc(sourceDateJs).tz(timezone);

  /*
   * DST changes can cause issues with adding/subtracting days
   * And Dayjs add method does not handle DST changes well
   * See: https://github.com/iamkun/dayjs/issues/1271#issuecomment-772542205
   */

  const targetDate = sourceDateTzJs
    .date(sourceDateTzJs.date() + offsetDays)
    .tz(timezone, true);

  return targetDate
    .set("h", sourceDateTzJs.hour())
    .set("m", sourceDateTzJs.minute())
    .set("s", sourceDateTzJs.second())
    .set("ms", sourceDateTzJs.millisecond())
    .utc();
}

const clockIn = dayjs("2025-11-02T04:23:24.872Z");

let clockOut = clockIn
  .tz("America/Los_Angeles")
  // .startOf("day")
  .set("hour", 2)
  .set("minute", 0)
  .set("second", 0)
  .set("millisecond", 0)
  .utc();

console.log("Clock In: ", clockIn.toISOString());
console.log(
  "Clock Out:",
  clockOut.toISOString(),
  clockOut.tz("America/Los_Angeles").format("YYYY-MM-DD HH:mm:ss")
);

if (clockOut.isBefore(clockIn)) {
  clockOut = calculateOffsetDate({
    sourceDateJs: dayjs(clockOut),
    timezone: "America/Los_Angeles",
    offsetDays: 1,
  });
}

console.log(
  "Clock Out:",
  clockOut.toISOString(),
  clockOut.tz("America/Los_Angeles").format("YYYY-MM-DD HH:mm:ss")
);

const clockInOutInterval = clockOut.diff(clockIn);

console.log(clockInOutInterval);
