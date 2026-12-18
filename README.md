# Improving User Onboarding, Time-to-Value, and Activation Rates (Tối ưu Onboarding người dùng, rút ngắn Time-to-Value và tăng Activation)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-onboarding-activation-aha-moment` | **License:** MIT

- **EN:** Diagnoses drop-offs in the new-user onboarding funnel, defines a data-backed Activation ('Aha Moment') metric, and designs low-friction product flows that accelerate Time-to-Value (TTV).
- **VI:** **Tối ưu Onboarding người dùng, rút ngắn Time-to-Value và tăng Activation** - Chẩn đoán điểm rơi trong phễu onboarding người dùng mới, xác định chỉ số kích hoạt (Aha Moment) dựa trên dữ liệu và thiết kế luồng trải nghiệm ít ma sát giúp rút ngắn thời gian nhận giá trị.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Improving User Onboarding, Time-to-Value, and Activation Rates** (**Tối ưu Onboarding người dùng, rút ngắn Time-to-Value và tăng Activation**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- New signups are high, but Day-1 or Week-1 retention drops sharply before users experience core value.
- Redesigning a cluttered signup or setup flow that asks too many questions before showing the product.
- Defining or recalibrating the product's official Activation metric using retention correlation analysis.
- Building personalized onboarding paths for different user roles or intent segments.

**Sample Prompts (EN / VI):**
- *"Use `pmg-onboarding-activation-aha-moment` to execute Improving User Onboarding, Time-to-Value, and Activation Rates for my current project."*
- *"Áp dụng skill `pmg-onboarding-activation-aha-moment` (Tối ưu Onboarding người dùng, rút ngắn Time-to-Value và tăng Activation) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Improving User Onboarding, Time-to-Value, and Activation Rates."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Optimize for Time-to-Value (TTV): get the user to their first meaningful outcome in the shortest possible path.
- Eliminate or defer every setup step (billing, team invites, profile fields) that is not strictly required for the first win.
- Use progressive disclosure and realistic sample data so users never land on a dead-end empty screen.
- Define Activation empirically as the early action set that strongly predicts long-term retention.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Signup-to-Retention Funnel Data** | Step-by-step conversion rates from signup through key early actions to Week-4 retention. |
| **Current Onboarding Flow** | Screenshots, step count, and required inputs of the existing first-run experience. |
| **Target Persona & Intent** | Primary user segments and what 'first success' looks like for each. |
| **Technical Constraints** | Auth requirements, data import dependencies, or external integrations needed for setup. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Signup-to-Retention Funnel Data": "<Step-by-step conversion rates from signup throug>",
  "Current Onboarding Flow": "<Screenshots, step count, and required inputs of >",
  "Target Persona & Intent": "<Primary user segments and what 'first success' l>",
  "Technical Constraints": "<Auth requirements, data import dependencies, or >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit the Current First-Run Funnel
  - Map every click, form field, email verification, and waiting state between landing and core value.
  - Identify the top 2 drop-off steps and measure median Time-to-Value for retained vs. churned cohorts.

### Step 2: Define or Validate the Activation Metric
  - Test candidate early behaviors (e.g., 'created 1st project + invited 1 teammate within 48h') against Week-4 retention lift.
  - Lock a single, crisp Activation definition that teams can track daily.

### Step 3: Apply Friction Removal and Empty-State Design
  - Remove non-essential fields from signup; move secondary configuration into an optional post-aha checklist.
  - Provide 1-click templates, pre-populated demo workspaces, or guided checklists for cold-start empty states.

### Step 4: Personalize by Intent Without Over-Branching
  - Ask at most 1 to 2 lightweight intent questions if they directly tailor the starting template or checklist.
  - Pair in-app guidance with behavior-triggered lifecycle emails/nudges only when users stall.

### Step 5: Experiment and Monitor Guardrails
  - A/B test onboarding changes against Activation Rate, Median TTV, and Day-7/Day-30 retention.
  - Watch guardrail metrics (support tickets, junk/spam signups, downstream paid conversion) to ensure quality holds.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Activation Rate: `(New signups completing Aha action set within N days / Total qualified signups) * 100%`.
- Bowling Alley Rule: Every onboarding flow needs a straight-line path (minimum steps) plus bumpers (contextual tooltips, triggered nudges).
- 3-Field Signup Ceiling: Never require more than 3 fields before entering the product unless legally mandated.
- No Blank Canvas Rule: Zero primary landing screens may render an unguided empty state for new accounts.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Replacing a bad product flow with a 12-step blocking tooltip tour that users immediately click 'Skip' on.
- [!] Measuring 'email verified' or 'profile completed' as Activation instead of actual core value delivery.
- [!] Forcing B2B users to invite teammates or connect production APIs before they can even preview the interface.
- [!] Optimizing top-of-funnel signup speed at the expense of Day-30 retention quality.

### Verification Checklist
- [ ] Step-by-step onboarding friction audit with drop-off rates and median TTV baseline.
- [ ] Data-backed Activation metric definition and target threshold.
- [ ] Redesigned first-run flow specification covering templates, empty states, and deferred setup.
- [ ] A/B experiment plan with primary, secondary, and guardrail metrics.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-onboarding-activation-aha-moment.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-onboarding-activation-aha-moment` (Windows) or `~/.gemini/config/plugins/pmg-onboarding-activation-aha-moment` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-onboarding-activation-aha-moment/` into `.agents/skills/pmg-onboarding-activation-aha-moment` or `.claude/skills/pmg-onboarding-activation-aha-moment`.

### Repository Layout / Cấu trúc tệp
```text
pmg-onboarding-activation-aha-moment/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-onboarding-activation-aha-moment/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
