# Grocery List Optimizer

This project generates a **cost-aware grocery list** that balances:

- user nutrition targets (from profile + goal),
- budget limits (weekly or monthly),
- dietary restrictions (vegetarian and common allergens),
- and preference consistency (category / keyword history signals).

It is designed to solve a constrained grocery planning problem instead of producing generic meal plans.

## Problem framing

Given a curated grocery table (price + nutrition + diet flags), the optimizer selects item quantities to minimize a fitness score that combines:

1. Nutrition deficits relative to targets,
2. Nutrition overshoot penalties,
3. Budget violation penalties,
4. Preference rewards from historical/explicit user signals.

Each candidate solution is a grocery list where each grocery item has an integer quantity.

## Data assumptions

The optimizer expects a static CSV file with this schema:

```csv
id,name,store,category,price,package_weight_g,protein_g,fat_g,carbs_g,calories_kcal,contains_nuts,is_vegetarian,has_dairy,has_gluten,has_egg
```

- All nutrient values are interpreted at the package level.
- Binary dietary flags use `1` for true and `0` for false.
- The repository bundles the curated dataset at `data/cleaned_grocery.csv`.
- End users do **not** upload their own CSV.

## How it works

1. **Nutrition target estimation**
   - Uses Mifflin-St Jeor style BMR estimate + activity multiplier.
   - Applies goal-based calorie adjustments (fat loss / maintenance / muscle gain).
   - Derives weekly or monthly calories/protein/fat/carbs targets.

2. **Constraint filtering**
   - Removes items violating vegetarian/allergen constraints.

3. **Candidate pool ranking**
   - Scores items by nutrition-per-dollar and preference matches.
   - Keeps top candidates as GA genes (search space reduction).

4. **Genetic algorithm optimization loop**
   - Chromosome: vector of integer quantities for candidate grocery items.
   - Fitness: nutrition target satisfaction + budget penalty + preference/history reward.
   - Evolution: elitism + tournament selection + one-point crossover + mutation + budget repair.

## Run locally

This is a static browser app that fetches bundled CSV data.

1. Serve `/workspace` with a static server (required for `fetch`):
   ```bash
   cd /workspace
   python3 -m http.server 8080
   ```
2. Open `http://localhost:8080`.
2. Fill out profile, budget, constraints, and preference fields.
3. Optionally add historical purchase keywords (comma-separated).
4. Click **Generate Optimized Grocery List**.

## Output

The UI returns:

- recommended grocery items with integer quantities,
- per-item and total cost,
- calories and macro totals versus computed targets,
- candidate pool diagnostics and GA run metadata.

## Notes and limitations

- This is a constrained evolutionary optimizer, not an exact global optimum solver.
- Real grocery behavior (brand loyalty, stockouts, coupons, changing prices) is simplified.
- Preference modeling uses category, keyword, and historical token matching; richer purchase-history modeling can be added later.
