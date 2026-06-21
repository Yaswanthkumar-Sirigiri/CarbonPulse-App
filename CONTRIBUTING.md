# Developer Contribution Guidelines

Welcome to the CarbonPulse codebase! To maintain maximum code quality, efficiency, and reliability, all contributors must adhere to the following guidelines across our development workflow.

---

## 1. Coding Standards & Guidelines (Step 1)
We follow strict JavaScript (ES6+) and React style guidelines to ensure consistency and readability:

* **Component Structure**: Write clean functional components using ES6 arrow functions. Expose named exports rather than defaults:
  ```javascript
  export const CarbonCard = ({ title, value }) => { ... };
  ```
* **Folder Organization**: Group files by feature/module types:
  - `/components/ui/` for raw UI styling blocks.
  - `/components/functional/` for sliders, calculators, and complex forms.
  - `/components/layout/` for structural nav containers.
  - `/pages/` for route page nodes.
* **Naming Conventions**:
  - Components and UI elements: **PascalCase** (e.g. `CarbonCalculatorForm.jsx`).
  - Functions, variables, hooks: **camelCase** (e.g. `calculateTransportEmissions`, `ecoScore`).
  - Constants: **UPPER_SNAKE_CASE** (e.g. `FACTORS`).
* **JSDoc Declarations**: Enforce detailed documentation on all shared helper utilities and hook structures.

---

## 2. Automated Testing Requirements (Step 2)
* **Unit testing is mandatory** for all calculation math files and global state reducers.
* **UI Component testing** is required to verify rendering logic and prop changes.
* We use **Vitest** for fast, concurrent runner execution.
* Ensure all tests pass before proposing updates:
  ```bash
  npm run test
  ```

---

## 3. Version Control Best Practices (Step 3)
We use **Git** for tracking changes:

* **Feature Branching**: Never push changes directly to the `main`/`master` branch. Always develop features inside isolated branches naming:
  `feature/feature-name` or `bugfix/issue-name`
* **Descriptive Commits**: Enforce commit message structures indicating the scope of the change:
  - `feat: add carbon twin scenario slider`
  - `fix: link distance inputs to labels`
  - `test: write unit tests for energy utilities`
* Keep pull requests small and focused on solving a single task.

---

## 4. Iterative Refactoring (Step 4)
* Refactor components regularly to keep them small and readable.
* **Constraint**: Never refactor code without writing automated test cases first to catch regressions.
* Make small, incremental commits so that issues are easy to trace and revert if necessary.
