#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
