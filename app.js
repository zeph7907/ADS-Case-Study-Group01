// Map stores junctions; each junction keeps its events in an array.
const junctions = new Map([
  ["J01", { name: "Central Square", events: [45, 65, 55, 88, 36] }],
  ["J02", { name: "Airport Road", events: [72, 81, 64, 91, 58] }],
  ["J03", { name: "Lake Junction", events: [28, 31, 42, 69, 25] }],
  ["J04", { name: "Tech Park", events: [38, 76, 53, 47] }]
]);

const rows = document.getElementById("rows");
const junctionSelect = document.getElementById("junction");
const targetSelect = document.getElementById("targetJunction");

function showData() {
  rows.innerHTML = "";
  junctionSelect.innerHTML = "";
  targetSelect.innerHTML = "";

  for (const [id, junction] of junctions) {
    rows.innerHTML += `<tr><td>${id}</td><td>${junction.name}</td><td>${junction.events.length}</td><td>${Math.round(junction.events.reduce((a,b) => a+b, 0) / junction.events.length)}</td></tr>`;
    junctionSelect.innerHTML += `<option value="${id}">${id}</option>`;
    targetSelect.innerHTML += `<option value="${id}">${id}</option>`;
  }

  document.getElementById("total").textContent =
    [...junctions.values()].reduce((n, j) => n + j.events.length, 0);
  const ranking = [...junctions].sort((a, b) => b[1].events.length - a[1].events.length);
  document.getElementById("ranking").textContent =
    ranking.map(([id, j]) => id + " (" + j.events.length + ")").join("  |  ");
}

document.getElementById("add").onclick = () => {
  const id = junctionSelect.value;
  const value = Number(document.getElementById("load").value);
  if (document.getElementById("load").value === "" || value < 0 || value > 100) {
    alert("Enter a traffic load from 0 to 100.");
    return;
  }
  junctions.get(id).events.push(value);
  document.getElementById("load").value = "";
  showData();
};

document.getElementById("analyse").onclick = () => {
  const events = junctions.get(targetSelect.value).events;
  const peak = slidingWindowMax(events, Math.min(3, events.length));
  document.getElementById("peak").textContent = "Highest 3-event window: " + Math.max(...peak);
  document.getElementById("kadane").textContent = "Maximum continuous traffic total: " + kadane(events);
  const target = Number(document.getElementById("target").value);
  const match = findTarget(events, target);
  document.getElementById("match").textContent = match
    ? "Target found between event " + match[0] + " and " + match[1]
    : "No matching interval found.";
};

showData();
