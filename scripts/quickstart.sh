#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="259"
SKILL_SLUG="pmg-onboarding-activation-aha-moment"
REPO_URL="https://github.com/vbc-official/pmg-onboarding-activation-aha-moment.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Signup-to-Retention Funnel Data" "Step-by-step conversion rates from signup through key early actions to Week-4 retention."
  printf '  - %s: %s\n' "Current Onboarding Flow" "Screenshots, step count, and required inputs of the existing first-run experience."
  printf '  - %s: %s\n' "Target Persona & Intent" "Primary user segments and what 'first success' looks like for each."
  printf '  - %s: %s\n' "Technical Constraints" "Auth requirements, data import dependencies, or external integrations needed for setup."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Step-by-step onboarding friction audit with drop-off rates and median TTV baseline."
  printf '%s\n' "2. [ ] Data-backed Activation metric definition and target threshold."
  printf '%s\n' "3. [ ] Redesigned first-run flow specification covering templates, empty states, and deferred setup."
  printf '%s\n' "4. [ ] A/B experiment plan with primary, secondary, and guardrail metrics."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Audit the Current First-Run Funnel"
  printf '   - %s\n' "Map every click, form field, email verification, and waiting state between landing and core value."
  printf '   - %s\n' "Identify the top 2 drop-off steps and measure median Time-to-Value for retained vs. churned cohorts."
  printf '%s\n' "2. Define or Validate the Activation Metric"
  printf '   - %s\n' "Test candidate early behaviors (e.g., 'created 1st project + invited 1 teammate within 48h') against Week-4 retention lift."
  printf '   - %s\n' "Lock a single, crisp Activation definition that teams can track daily."
  printf '%s\n' "3. Apply Friction Removal and Empty-State Design"
  printf '   - %s\n' "Remove non-essential fields from signup; move secondary configuration into an optional post-aha checklist."
  printf '   - %s\n' "Provide 1-click templates, pre-populated demo workspaces, or guided checklists for cold-start empty states."
  printf '%s\n' "4. Personalize by Intent Without Over-Branching"
  printf '   - %s\n' "Ask at most 1 to 2 lightweight intent questions if they directly tailor the starting template or checklist."
  printf '   - %s\n' "Pair in-app guidance with behavior-triggered lifecycle emails/nudges only when users stall."
  printf '%s\n' "5. Experiment and Monitor Guardrails"
  printf '   - %s\n' "A/B test onboarding changes against Activation Rate, Median TTV, and Day-7/Day-30 retention."
  printf '   - %s\n' "Watch guardrail metrics (support tickets, junk/spam signups, downstream paid conversion) to ensure quality holds."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Activation Rate: `(New signups completing Aha action set within N days / Total qualified signups) * 100%`."
  printf '  * %s\n' "Bowling Alley Rule: Every onboarding flow needs a straight-line path (minimum steps) plus bumpers (contextual tooltips, triggered nudges)."
  printf '  * %s\n' "3-Field Signup Ceiling: Never require more than 3 fields before entering the product unless legally mandated."
  printf '  * %s\n' "No Blank Canvas Rule: Zero primary landing screens may render an unguided empty state for new accounts."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
