const assert = require("node:assert/strict");
const { slidingWindowMax, kadane, findTarget } = require("./algorithms");

assert.deepEqual(slidingWindowMax([2, 5, 1, 7], 2), [5, 5, 7]);
assert.equal(kadane([2, -1, 4, -2]), 5);
assert.deepEqual(findTarget([2, 1, 3, 4], 7), [3, 4]);
assert.equal(findTarget([1, 2, 3], 20), null);

console.log("All tests passed.");
