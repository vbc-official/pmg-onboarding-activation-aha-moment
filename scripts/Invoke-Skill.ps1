<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-onboarding-activation-aha-moment.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-onboarding-activation-aha-moment'
)

$ErrorActionPreference = 'Stop'
$SkillId = '259'
$SkillSlug = 'pmg-onboarding-activation-aha-moment'
$RepoUrl = 'https://github.com/vbc-official/pmg-onboarding-activation-aha-moment.git'

$RequiredInputs = @(
    @{ Field = 'Signup-to-Retention Funnel Data'; Detail = 'Step-by-step conversion rates from signup through key early actions to Week-4 retention.' },
    @{ Field = 'Current Onboarding Flow'; Detail = 'Screenshots, step count, and required inputs of the existing first-run experience.' },
    @{ Field = 'Target Persona & Intent'; Detail = 'Primary user segments and what ''first success'' looks like for each.' },
    @{ Field = 'Technical Constraints'; Detail = 'Auth requirements, data import dependencies, or external integrations needed for setup.' }
)
$Checklist = @(
    'Step-by-step onboarding friction audit with drop-off rates and median TTV baseline.',
    'Data-backed Activation metric definition and target threshold.',
    'Redesigned first-run flow specification covering templates, empty states, and deferred setup.',
    'A/B experiment plan with primary, secondary, and guardrail metrics.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Improving User Onboarding, Time-to-Value, and Activation Rates'
            Category = 'Product Management & Agile'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
