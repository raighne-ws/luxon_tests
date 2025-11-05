const { DateTime } = require("luxon");

console.log("=== DST Transition Tests: Adding/Subtracting Days ===\n");

// Test 1: Adding days across Spring DST transition (Spring Forward)
// In 2024, DST starts March 10 at 2:00 AM (clock jumps to 3:00 AM)
console.log("Test 1: Adding 7 days across Spring DST transition");
console.log("-------------------------------------------------------");

const beforeSpringDST = DateTime.fromObject(
  { year: 2024, month: 3, day: 7, hour: 9 },
  { zone: "America/New_York" }
);

const afterAddSpring = beforeSpringDST.plus({ days: 7 });

console.log(
  `Start:  ${beforeSpringDST.toISO()} (${beforeSpringDST.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${beforeSpringDST.toFormat("ZZ")}, DST: ${
    beforeSpringDST.isInDST
  }`
);
console.log(
  `+7 days: ${afterAddSpring.toISO()} (${afterAddSpring.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${afterAddSpring.toFormat("ZZ")}, DST: ${
    afterAddSpring.isInDST
  }`
);
console.log(
  `        Clock time preserved: ${beforeSpringDST.toFormat(
    "HH:mm"
  )} → ${afterAddSpring.toFormat("HH:mm")}`
);
console.log("");

// Test 2: Subtracting days across Spring DST transition
console.log("Test 2: Subtracting 7 days across Spring DST transition");
console.log("-------------------------------------------------------");

const afterSpringDST = DateTime.fromObject(
  { year: 2024, month: 3, day: 14, hour: 9 },
  { zone: "America/New_York" }
);

const afterSubtractSpring = afterSpringDST.minus({ days: 7 });

console.log(
  `Start:  ${afterSpringDST.toISO()} (${afterSpringDST.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${afterSpringDST.toFormat("ZZ")}, DST: ${
    afterSpringDST.isInDST
  }`
);
console.log(
  `-7 days: ${afterSubtractSpring.toISO()} (${afterSubtractSpring.toFormat(
    "fff"
  )})`
);
console.log(
  `        Offset: UTC${afterSubtractSpring.toFormat("ZZ")}, DST: ${
    afterSubtractSpring.isInDST
  }`
);
console.log(
  `        Clock time preserved: ${afterSpringDST.toFormat(
    "HH:mm"
  )} → ${afterSubtractSpring.toFormat("HH:mm")}`
);
console.log("");

// Test 3: Adding days across Fall DST transition (Fall Back)
// In 2024, DST ends November 3 at 2:00 AM (clock falls back to 1:00 AM)
console.log("Test 3: Adding 7 days across Fall DST transition");
console.log("-------------------------------------------------------");

const beforeFallDST = DateTime.fromObject(
  { year: 2024, month: 10, day: 31, hour: 9 },
  { zone: "America/New_York" }
);

const afterAddFall = beforeFallDST.plus({ days: 7 });

console.log(
  `Start:  ${beforeFallDST.toISO()} (${beforeFallDST.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${beforeFallDST.toFormat("ZZ")}, DST: ${
    beforeFallDST.isInDST
  }`
);
console.log(
  `+7 days: ${afterAddFall.toISO()} (${afterAddFall.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${afterAddFall.toFormat("ZZ")}, DST: ${
    afterAddFall.isInDST
  }`
);
console.log(
  `        Clock time preserved: ${beforeFallDST.toFormat(
    "HH:mm"
  )} → ${afterAddFall.toFormat("HH:mm")}`
);
console.log("");

// Test 4: Subtracting days across Fall DST transition
console.log("Test 4: Subtracting 7 days across Fall DST transition");
console.log("-------------------------------------------------------");

const afterFallDST = DateTime.fromObject(
  { year: 2024, month: 11, day: 7, hour: 9 },
  { zone: "America/New_York" }
);

const afterSubtractFall = afterFallDST.minus({ days: 7 });

console.log(
  `Start:  ${afterFallDST.toISO()} (${afterFallDST.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${afterFallDST.toFormat("ZZ")}, DST: ${
    afterFallDST.isInDST
  }`
);
console.log(
  `-7 days: ${afterSubtractFall.toISO()} (${afterSubtractFall.toFormat("fff")})`
);
console.log(
  `        Offset: UTC${afterSubtractFall.toFormat("ZZ")}, DST: ${
    afterSubtractFall.isInDST
  }`
);
console.log(
  `        Clock time preserved: ${afterFallDST.toFormat(
    "HH:mm"
  )} → ${afterSubtractFall.toFormat("HH:mm")}`
);
console.log("");
