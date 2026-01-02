import { detectOS, type DetectedOS } from "./osDetector";

export type OSSafetyRule = {
  allow?: DetectedOS[];
  deny?: DetectedOS[];
};

export function isExecutionAllowed(rule?: OSSafetyRule) {
  if (!rule) return { allowed: true };

  const os = detectOS();

  if (rule.deny && rule.deny.includes(os)) {
    return {
      allowed: false,
      reason: `Execution blocked on ${os}`,
    };
  }

  if (rule.allow && !rule.allow.includes(os)) {
    return {
      allowed: false,
      reason: `Allowed only on: ${rule.allow.join(", ")}`,
    };
  }

  return { allowed: true };
}
