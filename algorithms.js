// Simple algorithms used in the traffic monitor.

function slidingWindowMax(values, size) {
  let answer = [];
  for (let i = 0; i <= values.length - size; i++) {
    answer.push(Math.max(...values.slice(i, i + size)));
  }
  return answer;
}

function kadane(values) {
  let best = -Infinity, sum = 0;
  for (let value of values) {
    sum = Math.max(value, sum + value);
    best = Math.max(best, sum);
  }
  return values.length ? best : 0;
}

function findTarget(values, target) {
  let left = 0, sum = 0;
  for (let right = 0; right < values.length; right++) {
    sum += values[right];
    while (sum > target && left <= right) sum -= values[left++];
    if (sum === target) return [left + 1, right + 1];
  }
  return null;
}

if (typeof module !== "undefined") {
  module.exports = { slidingWindowMax, kadane, findTarget };
}
