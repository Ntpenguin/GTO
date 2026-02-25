const drills = [
  {
    name: "BTN vs BB SRP C-Bet Ladder",
    spot: "Flop SRP",
    type: "Frequency",
    difficulty: "Intermediate",
    duration: 35,
    description: "Progressive board textures with delayed c-bet branches and river bluff cap checks.",
    tags: ["IP", "SRP", "Population Leak"],
  },
  {
    name: "SB 3-Bet Pot OOP Defense",
    spot: "3-Bet Pot",
    type: "Defense",
    difficulty: "Advanced",
    duration: 45,
    description: "Handle pressure nodes from flop to river with MDF checkpoints and raise traps.",
    tags: ["OOP", "vs Reg"],
  },
  {
    name: "UTG Open Integrity Drill",
    spot: "Preflop",
    type: "Range Recall",
    difficulty: "Beginner",
    duration: 20,
    description: "Rapid-fire hand audits to lock opening range thresholds by stack depth.",
    tags: ["100bb", "Core"],
  },
  {
    name: "BB vs CO Iso Squeeze Response",
    spot: "Preflop",
    type: "Tree Navigation",
    difficulty: "Advanced",
    duration: 40,
    description: "Select pure calls, 4-bet mixes, and trap frequencies with stack-sensitive logic.",
    tags: ["Node Lock", "Exploit Shield"],
  },
  {
    name: "Turn Probe Punish Pack",
    spot: "Turn",
    type: "Aggression",
    difficulty: "Intermediate",
    duration: 30,
    description: "Identify capped ranges and punish delayed lines with balanced overbet and check-back mixes.",
    tags: ["Probe", "Overbet"],
  },
  {
    name: "ICM Final Table Push/Fold",
    spot: "Tournament",
    type: "ICM",
    difficulty: "Advanced",
    duration: 50,
    description: "Nash baseline and custom payout pressure for 8-15bb scenarios.",
    tags: ["Final Table", "Stack Pressure"],
  },
];

const scenarios = {
  "Cash 100bb": {
    positions: ["UTG", "HJ", "CO", "BTN", "SB", "BB"],
    nodes: ["Open", "Vs Open 3Bet", "Vs 3Bet Call"],
  },
  "MTT 40bb": {
    positions: ["UTG", "LJ", "HJ", "CO", "BTN", "SB", "BB"],
    nodes: ["Open", "Vs Open Jam", "Vs Open Flat"],
  },
  "HU 100bb": {
    positions: ["BTN", "BB"],
    nodes: ["Open", "Vs 3Bet", "Limp Strategy"],
  },
};

const rankOrder = ["A", "K", "Q", "J", "T", "9", "8", "7", "6", "5", "4", "3", "2"];

const typeWeight = {
  aggression: ["Aggression", "Tree Navigation"],
  defense: ["Defense", "Frequency"],
  endgame: ["ICM", "Range Recall"],
  balanced: ["Frequency", "Defense", "Range Recall", "Aggression"],
};

const spotFilter = document.getElementById("spotFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const typeFilter = document.getElementById("typeFilter");
const drillList = document.getElementById("drillList");
const drillTemplate = document.getElementById("drillTemplate");
const intensity = document.getElementById("intensity");
const intensityLabel = document.getElementById("intensityLabel");
const buildPlanBtn = document.getElementById("buildPlanBtn");
const exportBtn = document.getElementById("exportBtn");
const planEl = document.getElementById("plan");
const hoursPerWeek = document.getElementById("hoursPerWeek");
const skillFocus = document.getElementById("skillFocus");
const matrix = document.getElementById("matrix");
const rangeScenario = document.getElementById("rangeScenario");
const heroPosition = document.getElementById("heroPosition");
const actionNode = document.getElementById("actionNode");

function uniqueValues(key) {
  return [...new Set(drills.map((item) => item[key]))];
}

function setupFilters() {
  const fill = (select, values) => {
    select.innerHTML = `<option value="all">All</option>${values
      .map((value) => `<option value="${value}">${value}</option>`)
      .join("")}`;
  };

  fill(spotFilter, uniqueValues("spot"));
  fill(difficultyFilter, uniqueValues("difficulty"));
  fill(typeFilter, uniqueValues("type"));
}

function renderDrills() {
  drillList.innerHTML = "";

  const filtered = drills.filter((drill) => {
    const bySpot = spotFilter.value === "all" || drill.spot === spotFilter.value;
    const byDifficulty =
      difficultyFilter.value === "all" || drill.difficulty === difficultyFilter.value;
    const byType = typeFilter.value === "all" || drill.type === typeFilter.value;
    return bySpot && byDifficulty && byType;
  });

  filtered.forEach((drill) => {
    const node = drillTemplate.content.cloneNode(true);
    node.querySelector("h3").textContent = drill.name;
    node.querySelector(".meta").textContent = `${drill.spot} • ${drill.difficulty} • ${drill.duration} min`;
    node.querySelector(".description").textContent = drill.description;

    const tags = node.querySelector(".tags");
    drill.tags.concat(drill.type).forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "tag";
      chip.textContent = tag;
      tags.appendChild(chip);
    });

    drillList.appendChild(node);
  });
}

function prioritizeDrills() {
  const focus = skillFocus.value;
  const preferred = typeWeight[focus] || typeWeight.balanced;

  return [...drills].sort((a, b) => {
    const aWeight = preferred.indexOf(a.type);
    const bWeight = preferred.indexOf(b.type);
    return (aWeight === -1 ? 99 : aWeight) - (bWeight === -1 ? 99 : bWeight);
  });
}

function buildPlan() {
  const hours = Number(hoursPerWeek.value) || 10;
  const intensityMod = Number(intensity.value);
  const targetMinutes = hours * 60;
  const selected = prioritizeDrills();
  planEl.innerHTML = "";

  let consumed = 0;
  let idx = 0;
  while (consumed < targetMinutes && idx < 24) {
    const drill = selected[idx % selected.length];
    const scaledDuration = Math.round(drill.duration * (0.7 + intensityMod * 0.12));
    consumed += scaledDuration;

    const card = document.createElement("div");
    card.className = "plan-item";
    card.innerHTML = `<strong>Block ${idx + 1}:</strong> ${drill.name}<br/><span>${scaledDuration} min • ${drill.type} • ${drill.spot}</span>`;
    planEl.appendChild(card);
    idx += 1;
  }
}

function comboName(row, col) {
  if (row === col) {
    return `${rankOrder[row]}${rankOrder[col]}`;
  }

  const suited = row < col;
  const first = suited ? rankOrder[row] : rankOrder[col];
  const second = suited ? rankOrder[col] : rankOrder[row];
  return `${first}${second}${suited ? "s" : "o"}`;
}

function classifyCell(row, col) {
  const offset = row + col;

  if (row === col && row < 8) return "raise";
  if (row === col) return "call";
  if (row < col && offset < 9) return "raise";
  if (row < col && offset < 14) return "mix";
  if (row > col && offset < 10) return "call";
  if ((row + col + actionNode.selectedIndex + heroPosition.selectedIndex) % 5 === 0) return "mix";
  return "fold";
}

function renderMatrix() {
  matrix.innerHTML = "";

  for (let row = 0; row < 13; row += 1) {
    for (let col = 0; col < 13; col += 1) {
      const status = classifyCell(row, col);
      const cell = document.createElement("div");
      cell.className = `cell ${status}`;
      cell.textContent = comboName(row, col);
      cell.title = `${comboName(row, col)} • ${status.toUpperCase()} ${status === "mix" ? "(50/50 baseline)" : ""}`;
      matrix.appendChild(cell);
    }
  }
}

function setupRangeSelectors() {
  Object.keys(scenarios).forEach((scenario) => {
    const option = document.createElement("option");
    option.value = scenario;
    option.textContent = scenario;
    rangeScenario.appendChild(option);
  });

  const sync = () => {
    const selected = scenarios[rangeScenario.value];
    heroPosition.innerHTML = selected.positions
      .map((position) => `<option value="${position}">${position}</option>`)
      .join("");
    actionNode.innerHTML = selected.nodes
      .map((node) => `<option value="${node}">${node}</option>`)
      .join("");

    renderMatrix();
  };

  rangeScenario.addEventListener("change", sync);
  heroPosition.addEventListener("change", renderMatrix);
  actionNode.addEventListener("change", renderMatrix);

  rangeScenario.value = "Cash 100bb";
  sync();
}

function exportPlan() {
  const payload = {
    generatedAt: new Date().toISOString(),
    profile: {
      focus: skillFocus.value,
      hours: Number(hoursPerWeek.value),
      format: document.getElementById("gameFormat").value,
      intensity: Number(intensity.value),
    },
    drills,
    selectedFilters: {
      spot: spotFilter.value,
      difficulty: difficultyFilter.value,
      type: typeFilter.value,
    },
  };

  const data = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(payload, null, 2))}`;
  const link = document.createElement("a");
  link.href = data;
  link.download = "solverlab-plan.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

[spotFilter, difficultyFilter, typeFilter].forEach((control) => control.addEventListener("change", renderDrills));
intensity.addEventListener("input", () => {
  intensityLabel.textContent = `${intensity.value} / 5`;
});
buildPlanBtn.addEventListener("click", buildPlan);
exportBtn.addEventListener("click", exportPlan);

setupFilters();
setupRangeSelectors();
renderDrills();
buildPlan();
