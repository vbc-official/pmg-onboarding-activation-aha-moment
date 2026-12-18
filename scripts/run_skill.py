#!/usr/bin/env python3
"""Python runner and input validator for pmg-onboarding-activation-aha-moment."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
