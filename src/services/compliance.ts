import { fetchStaticPage, fetchDynamicPage } from "./fetchPage";
import { cleanText } from "./cleanText";
import { chunkText } from "./chunker";
import { Rule, Violation } from "./gemini";
import { extractRules, evaluateChunk } from './gem'
export async function checkCompliance(policyUrl: string, targetUrl: string) {
  const policy = await fetchStaticPage(policyUrl);
  const policyClean = cleanText(policy.text);
  const rules = await extractRules(policyClean);
  let target = await fetchStaticPage(targetUrl);

  if (target.text.length < 2000) {
    target.text = await fetchDynamicPage(targetUrl);
  }

  const targetClean = cleanText(target.text);
  const chunks = chunkText(targetClean);

  const violations = [];
  for (const chunk of chunks) {
    let rulesArr
    if(!Array.isArray(rules)) rulesArr = [rules]
    else rulesArr = rules
    const result = await evaluateChunk(rulesArr, chunk);
    violations.push(result);
  }

  return {
    policy_used: policy.finalUrl,
    target_evaluated: targetUrl,
    violation_count: violations.length,
    violations
  };
}
