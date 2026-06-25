export class SyntheticDataService {
  /**
   * Generates a synthetic dataset for Success Prediction.
   * X = features, y = success probability (0-100)
   */
  generateSuccessDataset(numRecords = 500) {
    const X = [];
    const y = [];

    for (let i = 0; i < numRecords; i++) {
      const progress = Math.random(); // 0 to 1
      const xp = Math.random();
      const level = Math.random();
      const streak = Math.random();
      const assessments = Math.random();
      const mins = Math.random();
      const resource = Math.random();
      const practice = Math.random();

      X.push([progress, xp, level, streak, assessments, mins, resource, practice]);

      // Heuristic for "Success"
      const score = (progress * 0.4 + streak * 0.2 + assessments * 0.2 + resource * 0.2) * 100;
      // Regression target, but ml-random-forest prefers classification by default
      // We will cast to discrete bins (0-10) for RFC or train as generic target
      y.push(Math.round(score / 10)); // Binned 0-10
    }

    return { X, y };
  }

  /**
   * Generates a synthetic dataset for Dropout Risk.
   * Output classes: 0 (LOW), 1 (MEDIUM), 2 (HIGH)
   */
  generateDropoutDataset(numRecords = 500) {
    const X = [];
    const y = [];

    for (let i = 0; i < numRecords; i++) {
      const inactive = Math.random();
      const missed = Math.random();
      const declining = Math.random();
      const breaks = Math.random();
      const assessmentPerf = Math.random();

      X.push([inactive, missed, declining, breaks, assessmentPerf]);

      const riskScore = inactive * 0.5 + missed * 0.3 + declining * 0.2 - assessmentPerf * 0.1;
      
      let riskClass = 0; // LOW
      if (riskScore > 0.6) riskClass = 2; // HIGH
      else if (riskScore > 0.3) riskClass = 1; // MEDIUM

      y.push(riskClass);
    }

    return { X, y };
  }

  /**
   * Generates a synthetic dataset for Resource Preference.
   * Classes: 0 (DOCS), 1 (VIDEO), 2 (BLOG), 3 (PRACTICE)
   */
  generateResourcePreferenceDataset(numRecords = 500) {
    const X = [];
    const y = [];

    for (let i = 0; i < numRecords; i++) {
      const v = [Math.random(), Math.random(), Math.random(), Math.random()];
      X.push(v);
      const maxIdx = v.indexOf(Math.max(...v));
      y.push(maxIdx);
    }

    return { X, y };
  }
}

export default new SyntheticDataService();
