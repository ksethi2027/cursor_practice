const ACTIVITY_MULTIPLIER = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  high: 1.725,
};

const GOAL_CALORIE_ADJUSTMENT = {
  fat_loss: -450,
  maintenance: 0,
  muscle_gain: 300,
};

const GOAL_PROTEIN_FACTOR = {
  fat_loss: 2.0,
  maintenance: 1.7,
  muscle_gain: 2.1,
};

const DEMO_DATASET = [
  {
    id: "demo_oats",
    name: "Rolled Oats",
    store: "Generic",
    category: "grains",
    price: 4.49,
    package_weight_g: 1000,
    protein_g: 130,
    fat_g: 70,
    carbs_g: 670,
    calories_kcal: 3890,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 1,
    has_egg: 0,
  },
  {
    id: "demo_eggs",
    name: "Large Eggs 12ct",
    store: "Generic",
    category: "protein",
    price: 3.29,
    package_weight_g: 600,
    protein_g: 75,
    fat_g: 60,
    carbs_g: 6,
    calories_kcal: 858,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 1,
  },
  {
    id: "demo_rice",
    name: "Brown Rice",
    store: "Generic",
    category: "grains",
    price: 3.99,
    package_weight_g: 907,
    protein_g: 70,
    fat_g: 20,
    carbs_g: 690,
    calories_kcal: 3320,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_chicken",
    name: "Chicken Breast",
    store: "Generic",
    category: "protein",
    price: 8.99,
    package_weight_g: 1000,
    protein_g: 310,
    fat_g: 40,
    carbs_g: 0,
    calories_kcal: 1650,
    contains_nuts: 0,
    is_vegetarian: 0,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_tofu",
    name: "Firm Tofu",
    store: "Generic",
    category: "protein",
    price: 2.79,
    package_weight_g: 396,
    protein_g: 42,
    fat_g: 24,
    carbs_g: 9,
    calories_kcal: 432,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_greek_yogurt",
    name: "Greek Yogurt",
    store: "Generic",
    category: "dairy",
    price: 5.49,
    package_weight_g: 907,
    protein_g: 90,
    fat_g: 20,
    carbs_g: 45,
    calories_kcal: 720,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 1,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_peanut_butter",
    name: "Peanut Butter",
    store: "Generic",
    category: "fats",
    price: 3.79,
    package_weight_g: 454,
    protein_g: 100,
    fat_g: 230,
    carbs_g: 90,
    calories_kcal: 2660,
    contains_nuts: 1,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_olive_oil",
    name: "Olive Oil",
    store: "Generic",
    category: "fats",
    price: 8.49,
    package_weight_g: 500,
    protein_g: 0,
    fat_g: 500,
    carbs_g: 0,
    calories_kcal: 4420,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_frozen_veg",
    name: "Frozen Mixed Vegetables",
    store: "Generic",
    category: "produce",
    price: 2.49,
    package_weight_g: 680,
    protein_g: 30,
    fat_g: 6,
    carbs_g: 115,
    calories_kcal: 600,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_bananas",
    name: "Bananas",
    store: "Generic",
    category: "produce",
    price: 2.99,
    package_weight_g: 1200,
    protein_g: 12,
    fat_g: 4,
    carbs_g: 276,
    calories_kcal: 1068,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
  {
    id: "demo_whole_wheat_bread",
    name: "Whole Wheat Bread",
    store: "Generic",
    category: "bakery",
    price: 2.99,
    package_weight_g: 680,
    protein_g: 88,
    fat_g: 24,
    carbs_g: 320,
    calories_kcal: 1800,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 1,
    has_egg: 0,
  },
  {
    id: "demo_black_beans",
    name: "Black Beans",
    store: "Generic",
    category: "protein",
    price: 1.79,
    package_weight_g: 425,
    protein_g: 32,
    fat_g: 3,
    carbs_g: 82,
    calories_kcal: 475,
    contains_nuts: 0,
    is_vegetarian: 1,
    has_dairy: 0,
    has_gluten: 0,
    has_egg: 0,
  },
];

const state = {
  items: [...DEMO_DATASET],
};

const elements = {
  age: document.getElementById("ageInput"),
  sex: document.getElementById("sexInput"),
  height: document.getElementById("heightInput"),
  weight: document.getElementById("weightInput"),
  activity: document.getElementById("activityInput"),
  goal: document.getElementById("goalInput"),
  budget: document.getElementById("budgetInput"),
  period: document.getElementById("periodInput"),
  vegetarian: document.getElementById("vegetarianInput"),
  nuts: document.getElementById("nutsInput"),
  dairy: document.getElementById("dairyInput"),
  gluten: document.getElementById("glutenInput"),
  egg: document.getElementById("eggInput"),
  categoryPrefs: document.getElementById("categoryPrefsInput"),
  keywordPrefs: document.getElementById("keywordPrefsInput"),
  prefWeight: document.getElementById("prefWeightInput"),
  csvInput: document.getElementById("csvInput"),
  runButton: document.getElementById("runOptimizerBtn"),
  clearButton: document.getElementById("clearResultsBtn"),
  status: document.getElementById("statusText"),
  summaryBlock: document.getElementById("summaryBlock"),
  resultBody: document.getElementById("resultBody"),
  emptyState: document.getElementById("emptyState"),
};

function setStatus(message, kind = "neutral") {
  elements.status.textContent = message;
  elements.status.dataset.kind = kind;
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function tokenizeCsvLine(line) {
  const fields = [];
  let token = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"' && inQuotes && next === '"') {
      token += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      fields.push(token.trim());
      token = "";
      continue;
    }

    token += char;
  }

  fields.push(token.trim());
  return fields;
}

function parseGroceryCsv(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error("CSV must include a header and at least one row.");
  }

  const headers = tokenizeCsvLine(lines[0]);
  const indexByHeader = Object.fromEntries(headers.map((h, index) => [h, index]));
  const requiredHeaders = [
    "id",
    "name",
    "store",
    "category",
    "price",
    "package_weight_g",
    "protein_g",
    "fat_g",
    "carbs_g",
    "calories_kcal",
    "contains_nuts",
    "is_vegetarian",
    "has_dairy",
    "has_gluten",
    "has_egg",
  ];

  const missing = requiredHeaders.filter((header) => indexByHeader[header] === undefined);
  if (missing.length > 0) {
    throw new Error(`CSV missing required columns: ${missing.join(", ")}`);
  }

  const parsedItems = [];
  for (let lineIndex = 1; lineIndex < lines.length; lineIndex += 1) {
    const row = tokenizeCsvLine(lines[lineIndex]);
    const item = {
      id: row[indexByHeader.id],
      name: row[indexByHeader.name],
      store: row[indexByHeader.store],
      category: row[indexByHeader.category],
      price: toNumber(row[indexByHeader.price]),
      package_weight_g: toNumber(row[indexByHeader.package_weight_g]),
      protein_g: toNumber(row[indexByHeader.protein_g]),
      fat_g: toNumber(row[indexByHeader.fat_g]),
      carbs_g: toNumber(row[indexByHeader.carbs_g]),
      calories_kcal: toNumber(row[indexByHeader.calories_kcal]),
      contains_nuts: toNumber(row[indexByHeader.contains_nuts]),
      is_vegetarian: toNumber(row[indexByHeader.is_vegetarian]),
      has_dairy: toNumber(row[indexByHeader.has_dairy]),
      has_gluten: toNumber(row[indexByHeader.has_gluten]),
      has_egg: toNumber(row[indexByHeader.has_egg]),
    };

    if (!item.id || !item.name || item.price <= 0 || item.calories_kcal <= 0) {
      continue;
    }
    parsedItems.push(item);
  }

  if (parsedItems.length === 0) {
    throw new Error("No valid grocery rows found in CSV.");
  }

  return parsedItems;
}

function getUserInputs() {
  const age = toNumber(elements.age.value, 22);
  const heightCm = toNumber(elements.height.value, 175);
  const weightKg = toNumber(elements.weight.value, 70);
  const sex = elements.sex.value;
  const activity = elements.activity.value;
  const goal = elements.goal.value;
  const budget = toNumber(elements.budget.value, 100);
  const period = elements.period.value;
  const preferenceWeight = toNumber(elements.prefWeight.value, 45) / 100;

  const categoryPrefs = elements.categoryPrefs.value
    .toLowerCase()
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  const keywordPrefs = elements.keywordPrefs.value
    .toLowerCase()
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  return {
    age,
    heightCm,
    weightKg,
    sex,
    activity,
    goal,
    budget,
    period,
    preferenceWeight,
    categoryPrefs,
    keywordPrefs,
    vegetarianOnly: elements.vegetarian.checked,
    excludeNuts: elements.nuts.checked,
    excludeDairy: elements.dairy.checked,
    excludeGluten: elements.gluten.checked,
    excludeEgg: elements.egg.checked,
  };
}

function calculateNutritionTargets(inputs) {
  const { sex, weightKg, heightCm, age, activity, goal, period } = inputs;
  let bmr;

  if (sex === "male") {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else if (sex === "female") {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 78;
  }

  const tdee = bmr * (ACTIVITY_MULTIPLIER[activity] ?? ACTIVITY_MULTIPLIER.light);
  const dailyCalories = Math.max(1200, tdee + (GOAL_CALORIE_ADJUSTMENT[goal] ?? 0));
  const proteinPerDay = Math.max(50, weightKg * (GOAL_PROTEIN_FACTOR[goal] ?? 1.7));
  const fatPerDay = Math.max(35, weightKg * 0.8);
  const carbPerDay = Math.max(80, (dailyCalories - proteinPerDay * 4 - fatPerDay * 9) / 4);
  const days = period === "monthly" ? 30.4 : 7;

  return {
    calories_kcal: dailyCalories * days,
    protein_g: proteinPerDay * days,
    fat_g: fatPerDay * days,
    carbs_g: carbPerDay * days,
    days,
  };
}

function applyDietaryFilters(items, inputs) {
  return items.filter((item) => {
    if (inputs.vegetarianOnly && item.is_vegetarian !== 1) return false;
    if (inputs.excludeNuts && item.contains_nuts === 1) return false;
    if (inputs.excludeDairy && item.has_dairy === 1) return false;
    if (inputs.excludeGluten && item.has_gluten === 1) return false;
    if (inputs.excludeEgg && item.has_egg === 1) return false;
    return true;
  });
}

function preferenceMatchScore(item, inputs) {
  const itemName = item.name.toLowerCase();
  const itemCategory = item.category.toLowerCase();

  let score = 0;
  for (const categoryToken of inputs.categoryPrefs) {
    if (itemCategory.includes(categoryToken)) score += 1;
  }
  for (const keywordToken of inputs.keywordPrefs) {
    if (itemName.includes(keywordToken)) score += 1;
  }
  return score;
}

function quantityCap(item, period) {
  const periodFactor = period === "monthly" ? 2.8 : 1;
  if (item.package_weight_g >= 1500) return Math.max(1, Math.round(2 * periodFactor));
  if (item.package_weight_g >= 900) return Math.max(2, Math.round(3 * periodFactor));
  return Math.max(2, Math.round(5 * periodFactor));
}

function calculateTotals(solution) {
  return solution.reduce(
    (totals, row) => {
      totals.cost += row.item.price * row.qty;
      totals.calories_kcal += row.item.calories_kcal * row.qty;
      totals.protein_g += row.item.protein_g * row.qty;
      totals.fat_g += row.item.fat_g * row.qty;
      totals.carbs_g += row.item.carbs_g * row.qty;
      totals.preferenceScore += row.prefScore * row.qty;
      return totals;
    },
    {
      cost: 0,
      calories_kcal: 0,
      protein_g: 0,
      fat_g: 0,
      carbs_g: 0,
      preferenceScore: 0,
    }
  );
}

function computeFitness(totals, targets, budget, preferenceWeight) {
  const deficits =
    Math.max(0, targets.calories_kcal - totals.calories_kcal) / targets.calories_kcal +
    Math.max(0, targets.protein_g - totals.protein_g) / targets.protein_g +
    Math.max(0, targets.fat_g - totals.fat_g) / targets.fat_g +
    Math.max(0, targets.carbs_g - totals.carbs_g) / targets.carbs_g;

  const overshoot =
    Math.max(0, totals.calories_kcal - targets.calories_kcal * 1.25) / targets.calories_kcal +
    Math.max(0, totals.protein_g - targets.protein_g * 1.4) / targets.protein_g +
    Math.max(0, totals.fat_g - targets.fat_g * 1.4) / targets.fat_g +
    Math.max(0, totals.carbs_g - targets.carbs_g * 1.4) / targets.carbs_g;

  const budgetPenalty = totals.cost > budget ? ((totals.cost - budget) / budget) * 8 : 0;
  const prefReward = (totals.preferenceScore / 60) * preferenceWeight;
  return deficits * 7 + overshoot * 1.5 + budgetPenalty - prefReward;
}

function buildCandidatePool(items, targets, inputs) {
  const weighted = items
    .map((item) => {
      const prefScore = preferenceMatchScore(item, inputs);
      const calorieTerm = item.calories_kcal / Math.max(item.price, 0.01) / targets.calories_kcal;
      const proteinTerm = item.protein_g / Math.max(item.price, 0.01) / targets.protein_g;
      const fatTerm = item.fat_g / Math.max(item.price, 0.01) / targets.fat_g;
      const carbTerm = item.carbs_g / Math.max(item.price, 0.01) / targets.carbs_g;
      const nutritionDensity = calorieTerm * 0.25 + proteinTerm * 0.35 + fatTerm * 0.15 + carbTerm * 0.25;
      const score = nutritionDensity + prefScore * (0.06 + inputs.preferenceWeight * 0.09);

      return {
        item,
        prefScore,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);

  const poolSize = Math.min(500, weighted.length);
  return weighted.slice(0, poolSize);
}

function optimizeGroceryList(items, inputs, targets) {
  const filtered = applyDietaryFilters(items, inputs);
  if (filtered.length === 0) {
    throw new Error("No grocery items remain after applying dietary restrictions.");
  }

  const candidates = buildCandidatePool(filtered, targets, inputs);
  const solution = candidates.map((entry) => ({ ...entry, qty: 0 }));
  let totals = calculateTotals(solution);
  let currentFitness = computeFitness(totals, targets, inputs.budget, inputs.preferenceWeight);

  const maxIterations = 550;
  for (let step = 0; step < maxIterations; step += 1) {
    let bestIndex = -1;
    let bestFitness = currentFitness;

    for (let idx = 0; idx < solution.length; idx += 1) {
      const row = solution[idx];
      const maxQty = quantityCap(row.item, inputs.period);
      if (row.qty >= maxQty) continue;
      if (totals.cost + row.item.price > inputs.budget * 1.03) continue;

      row.qty += 1;
      const nextTotals = calculateTotals(solution);
      const nextFitness = computeFitness(nextTotals, targets, inputs.budget, inputs.preferenceWeight);
      row.qty -= 1;

      if (nextFitness + 1e-6 < bestFitness) {
        bestFitness = nextFitness;
        bestIndex = idx;
      }
    }

    if (bestIndex === -1) break;
    solution[bestIndex].qty += 1;
    totals = calculateTotals(solution);
    currentFitness = bestFitness;
  }

  // Small pruning pass to reduce unnecessary items.
  for (let idx = 0; idx < solution.length; idx += 1) {
    const row = solution[idx];
    while (row.qty > 0) {
      row.qty -= 1;
      const nextTotals = calculateTotals(solution);
      const nextFitness = computeFitness(nextTotals, targets, inputs.budget, inputs.preferenceWeight);
      if (nextFitness <= currentFitness + 0.01) {
        totals = nextTotals;
        currentFitness = nextFitness;
      } else {
        row.qty += 1;
        break;
      }
    }
  }

  const selected = solution
    .filter((row) => row.qty > 0)
    .sort((a, b) => b.item.price * b.qty - a.item.price * a.qty);

  return {
    selected,
    totals,
    targets,
    filteredCount: filtered.length,
    candidatePoolCount: candidates.length,
    fitness: currentFitness,
  };
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function renderSummary(result, inputs) {
  const budgetUtilization = (result.totals.cost / inputs.budget) * 100;
  const macro = (actual, target) => `${Math.round(actual)} / ${Math.round(target)} (${((actual / target) * 100).toFixed(0)}%)`;

  elements.summaryBlock.innerHTML = `
    <div class="summary-grid">
      <div><strong>Budget:</strong> ${formatCurrency(result.totals.cost)} / ${formatCurrency(inputs.budget)} (${budgetUtilization.toFixed(1)}%)</div>
      <div><strong>Calories:</strong> ${macro(result.totals.calories_kcal, result.targets.calories_kcal)}</div>
      <div><strong>Protein:</strong> ${macro(result.totals.protein_g, result.targets.protein_g)} g</div>
      <div><strong>Fat:</strong> ${macro(result.totals.fat_g, result.targets.fat_g)} g</div>
      <div><strong>Carbs:</strong> ${macro(result.totals.carbs_g, result.targets.carbs_g)} g</div>
      <div><strong>Candidate items:</strong> ${result.candidatePoolCount} (filtered from ${result.filteredCount})</div>
    </div>
  `;
}

function renderResultTable(selectedRows) {
  elements.resultBody.innerHTML = "";
  for (const row of selectedRows) {
    const tr = document.createElement("tr");
    const subtotal = row.item.price * row.qty;
    tr.innerHTML = `
      <td>${row.item.name}</td>
      <td>${row.item.store}</td>
      <td>${row.item.category}</td>
      <td>${row.qty}</td>
      <td>${formatCurrency(row.item.price)}</td>
      <td>${formatCurrency(subtotal)}</td>
      <td>${Math.round(row.item.calories_kcal * row.qty)}</td>
      <td>${Math.round(row.item.protein_g * row.qty)}</td>
      <td>${Math.round(row.item.fat_g * row.qty)}</td>
      <td>${Math.round(row.item.carbs_g * row.qty)}</td>
    `;
    elements.resultBody.appendChild(tr);
  }
}

function renderEmptyState(isEmpty) {
  elements.emptyState.hidden = !isEmpty;
}

function clearResults(options = {}) {
  const { keepStatus = false } = options;
  elements.summaryBlock.innerHTML = "";
  elements.resultBody.innerHTML = "";
  renderEmptyState(true);
  if (!keepStatus) {
    setStatus("Results cleared. Ready.", "neutral");
  }
}

async function loadCsvFromInput() {
  const file = elements.csvInput.files?.[0];
  if (!file) {
    state.items = [...DEMO_DATASET];
    setStatus("Using built-in demo dataset.", "neutral");
    return;
  }

  const csvText = await file.text();
  state.items = parseGroceryCsv(csvText);
  setStatus(`Loaded ${state.items.length} grocery items from ${file.name}.`, "success");
}

async function runOptimizer() {
  try {
    setStatus("Loading data and running optimizer...", "neutral");
    await loadCsvFromInput();

    const inputs = getUserInputs();
    if (inputs.budget <= 0) {
      throw new Error("Budget must be greater than zero.");
    }

    const targets = calculateNutritionTargets(inputs);
    const result = optimizeGroceryList(state.items, inputs, targets);

    if (result.selected.length === 0) {
      throw new Error("Optimizer could not find a suitable grocery list under current constraints.");
    }

    renderSummary(result, inputs);
    renderResultTable(result.selected);
    renderEmptyState(false);
    setStatus(`Optimization complete. ${result.selected.length} items recommended.`, "success");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error while optimizing.";
    clearResults({ keepStatus: true });
    setStatus(message, "error");
  }
}

function attachEvents() {
  elements.runButton.addEventListener("click", runOptimizer);
  elements.clearButton.addEventListener("click", clearResults);
}

function init() {
  attachEvents();
  clearResults();
}

init();
