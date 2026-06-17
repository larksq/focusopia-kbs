---
doc_type: short
full_text: sources/0561 - Traffic Scenario Orchestration from Language Via Constraint Satisfaction.md
---

# 0561. Traffic Scenario Orchestration from Language Via Constraint Satisfaction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Traffic Scenario Orchestration from Language Via Constraint Satisfaction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.06966v1
- PDF: https://arxiv.org/pdf/2605.06966v1

## Abstract-backed summary

Autonomous vehicles (AVs) require extensive testing in simulation, but test case generation for
driving scenarios is laborious. The desired scenarios are often out-of-distribution and have precise
requirements on interactions with the AV policy under test. Manually programming scenarios allows
for precise controllability but is difficult to scale. On the other hand, statistical models can
leverage compute and data, but struggle with precise controllability when out-of-distribution. We
cast scenario orchestration as a constraint-solving problem and present a language-in,
simulation-out scenario orchestrator for closed-loop testing AVs. Our approach leverages foundation
model reasoning to translate general, natural language descriptions into a set of constraints as a
scenario representation. This then allows us to leverage off the shelf solvers to solve for actor
behaviors which meet precise testing intentions in closed-loop. Under a benchmark of carefully
crafted and diverse scenario descriptions, our approach greatly outperforms our baselines in
orchestration success rate. We further show that our closed-loop approach is especially important
for scenarios which require ego-reactive specifications.

## Key concepts

- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/closed-loop|Closed Loop]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/0561 - Traffic Scenario Orchestration from Language Via Constraint Satisfaction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Frieda Rong, Chris Zhang, Kelvin Wong, Raquel Urtasun

