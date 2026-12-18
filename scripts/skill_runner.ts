import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "259",
  "slug": "pmg-onboarding-activation-aha-moment",
  "title": "Improving User Onboarding, Time-to-Value, and Activation Rates",
  "description": "Diagnoses drop-offs in the new-user onboarding funnel, defines a data-backed Activation ('Aha Moment') metric, and designs low-friction product flows that accelerate Time-to-Value (TTV).",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Signup-to-Retention Funnel Data",
      "detail": "Step-by-step conversion rates from signup through key early actions to Week-4 retention."
    },
    {
      "field": "Current Onboarding Flow",
      "detail": "Screenshots, step count, and required inputs of the existing first-run experience."
    },
    {
      "field": "Target Persona & Intent",
      "detail": "Primary user segments and what 'first success' looks like for each."
    },
    {
      "field": "Technical Constraints",
      "detail": "Auth requirements, data import dependencies, or external integrations needed for setup."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit the Current First-Run Funnel",
      "actions": [
        "Map every click, form field, email verification, and waiting state between landing and core value.",
        "Identify the top 2 drop-off steps and measure median Time-to-Value for retained vs. churned cohorts."
      ]
    },
    {
      "stepTitle": "Define or Validate the Activation Metric",
      "actions": [
        "Test candidate early behaviors (e.g., 'created 1st project + invited 1 teammate within 48h') against Week-4 retention lift.",
        "Lock a single, crisp Activation definition that teams can track daily."
      ]
    },
    {
      "stepTitle": "Apply Friction Removal and Empty-State Design",
      "actions": [
        "Remove non-essential fields from signup; move secondary configuration into an optional post-aha checklist.",
        "Provide 1-click templates, pre-populated demo workspaces, or guided checklists for cold-start empty states."
      ]
    },
    {
      "stepTitle": "Personalize by Intent Without Over-Branching",
      "actions": [
        "Ask at most 1 to 2 lightweight intent questions if they directly tailor the starting template or checklist.",
        "Pair in-app guidance with behavior-triggered lifecycle emails/nudges only when users stall."
      ]
    },
    {
      "stepTitle": "Experiment and Monitor Guardrails",
      "actions": [
        "A/B test onboarding changes against Activation Rate, Median TTV, and Day-7/Day-30 retention.",
        "Watch guardrail metrics (support tickets, junk/spam signups, downstream paid conversion) to ensure quality holds."
      ]
    }
  ],
  "rules": [
    "Activation Rate: `(New signups completing Aha action set within N days / Total qualified signups) * 100%`.",
    "Bowling Alley Rule: Every onboarding flow needs a straight-line path (minimum steps) plus bumpers (contextual tooltips, triggered nudges).",
    "3-Field Signup Ceiling: Never require more than 3 fields before entering the product unless legally mandated.",
    "No Blank Canvas Rule: Zero primary landing screens may render an unguided empty state for new accounts."
  ],
  "pitfalls": [
    "Replacing a bad product flow with a 12-step blocking tooltip tour that users immediately click 'Skip' on.",
    "Measuring 'email verified' or 'profile completed' as Activation instead of actual core value delivery.",
    "Forcing B2B users to invite teammates or connect production APIs before they can even preview the interface.",
    "Optimizing top-of-funnel signup speed at the expense of Day-30 retention quality."
  ],
  "checklist": [
    "Step-by-step onboarding friction audit with drop-off rates and median TTV baseline.",
    "Data-backed Activation metric definition and target threshold.",
    "Redesigned first-run flow specification covering templates, empty states, and deferred setup.",
    "A/B experiment plan with primary, secondary, and guardrail metrics."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
