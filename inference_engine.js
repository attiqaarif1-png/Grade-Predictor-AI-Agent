class InferenceEngine {
  constructor(rules) {
    this.rules = rules;
  }

  normalize(symptom) {
    return symptom.trim().toLowerCase();
  }

  diagnose(userSymptoms) {
    const workingMemory = new Set(userSymptoms.map(s => this.normalize(s)));
    const results = [];

    for (const [disease, rule] of Object.entries(this.rules)) {
      const ruleSymptoms = rule.symptoms.map(s => this.normalize(s));
      const matched = ruleSymptoms.filter(s => workingMemory.has(s));

      if (matched.length >= rule.required) {
        const rawConfidence = (matched.length / ruleSymptoms.length) * rule.weight * 100;
        const confidence = Math.min(parseFloat(rawConfidence.toFixed(1)), 95.0);

        results.push({
          disease,
          confidence,
          matchedSymptoms: matched,
          totalSymptoms: ruleSymptoms.length,
          required: rule.required
        });
      }
    }

    results.sort((a, b) => b.confidence - a.confidence);
    return results.slice(0, 5);
  }
}
