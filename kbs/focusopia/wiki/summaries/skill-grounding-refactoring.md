---
doc_type: short
full_text: sources/skill-grounding-refactoring.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2202
focusopia_cluster_tags:
  - focusopia/cluster/skill-grounding-refactoring-2202
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/skill-grounding-refactoring-2202
---

# Skill Grounding Refactoring

## Overview
This paper introduces **RECENT**, a refactoring-centric framework for **skill grounding** in embodied agents. The core idea is to represent skills as executable code and adapt them to new robots or environments by changing only the **execution bindings** needed for deployment, rather than regenerating the entire skill from scratch.

## Main Contribution
RECENT separates a skill’s:
- **semantic control structure** from
- **embodiment- and environment-specific execution details**

This lets a small language model ([[small language models]]) perform reliable adaptation through localized code refactoring, making the approach practical when large language models are unavailable or too expensive.

## Why It Matters
Skill grounding is difficult because even small differences in robot embodiment or environment can break a reusable skill. This challenge is especially important in [[embodied agents]] operating in dynamic, partially observable settings. The paper argues that classic LLM-based generation is not always viable, while small language models alone are often not strong enough to reliably rewrite full programs.

RECENT addresses this gap by using [[code refactoring]] as the mechanism for adaptation.

## How RECENT Works
Instead of asking the model to synthesize a new policy end-to-end, RECENT:
1. encodes skills as executable code,
2. preserves the original semantic intent and control flow,
3. localizes changes to execution bindings,
4. adapts the skill to the target embodiment or environment.

This is described as a **refactoring-centric agent framework**.

## Findings
The paper evaluates RECENT across multiple skill grounding scenarios involving different robot embodiments and dynamic environments. The reported results show that:
- RECENT performs robustly on long-horizon tasks,
- it outperforms other [[Code-as-Policies]] methods built around small language models,
- it matches the task performance of LLM-based Code-as-Policies approaches.

## Key Ideas
- **Skill grounding**: adapting a reusable skill so it works in a new setting.
- **Refactoring over regeneration**: change only what depends on the deployment context.
- **Localized execution binding**: keep the logic stable while swapping environment-specific details.
- **sLM practicality**: small models can be effective when the adaptation problem is structured well.

## Takeaway
RECENT shows that careful program structure can make skill transfer more reliable and efficient for small language models, offering a strong alternative to full-code regeneration in [[autonomous agents]] and robotic control.

## Related Concepts
- [[concepts/refactoring-centric-skill-grounding]]
- [[concepts/cross-embodiment-retargeting]]
- [[concepts/embodiment-canonicalization]]
- [[concepts/intention-decoupling]]
- [[concepts/skill-composition]]
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/autonomy]]
- [[concepts/world-action-models]]
- [[small language models]]
- [[code refactoring]]
- [[embodied agents]]
- [[Code-as-Policies]]
- [[autonomous agents]]