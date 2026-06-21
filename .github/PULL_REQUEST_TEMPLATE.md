## Pull Request Template

### Description of Changes
*Provide a concise summary of the changes made and the problem they resolve. Mention any relevant issues or tasks.*

---

### PR Validation Checklist (Step 5)

Please verify the following guidelines are satisfied before requesting a review:

- [ ] **Linting Audit (Step 6)**: Running `npm run lint` completes with `0` errors or style warnings.
- [ ] **Automated Tests (Step 2)**: Added new unit tests or component test assertions, and running `npm run test` reports 100% pass rates.
- [ ] **Accessibility (Lighthouse/ARIA)**: Linked all form inputs to `<label htmlFor="...">` tags, verified screen-reader labels on buttons, and checked color contrast states.
- [ ] **Initial Bundle Optimization (Step 4)**: Initial bundle weight is within limits (<100kB) and Rollup code-splitting executes correctly.

---

### Code Review Guidelines

When reviewing this PR, please keep the following code review principles in mind:
1. **Focus on the code, not the person**: Keep comments constructive, clear, and objective. 
2. **Encourage open and honest feedback**: Ask questions rather than making assumptions.
3. **Make it a team effort**: Work together to refactor, improve, and optimize the changes!
