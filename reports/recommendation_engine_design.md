# Recommendation Engine Design Report

**Objective:** Map identified missing skills to optimized, category-grouped learning resource bundles.

## Execution Flow
1. **Skill Gap Integration:** Uses `skillGapService.js` to subtract user skills from target role requirements.
2. **Resource Fetching:** For each missing skill, queries `resourceRepository.findBySkill(skillId)` to grab candidate resources.
3. **Delegation:** Passes raw resources to `rankingEngine.js` for evaluation and categorization.
4. **Bundle Assembly:** Outputs the strict JSON contract enforcing `{ skill, priority, resources: { ...categories } }`.
5. **Priority Sorting:** Sorts bundles so `HIGH` priority skills are recommended to the user before `LOW` priority skills.

**Verdict:** Creates a robust output contract that the frontend can seamlessly map into multi-lane learning carousels.
