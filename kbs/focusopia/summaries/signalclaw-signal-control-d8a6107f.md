---
source_original_title: "SignalClaw: LLM-Guided Evolutionary Synthesis of Interpretable Traffic Signal Control Skills"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "signalclaw-signal-control-d8a6107f"
source_nickname: "SignalClaw Signal Control"
doc_type: short
full_text: sources/signalclaw-signal-control-d8a6107f.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# SignalClaw Signal Control

## Summary
SignalClaw proposes an LLM-guided evolutionary framework for traffic signal control that aims to combine **performance**, **interpretability**, and **runtime compositionality**. The core idea is to synthesize control skills as readable, editable programs rather than opaque neural policies, while using language-model feedback to iteratively improve them.

## Key ideas
- **Program synthesis for control**: Instead of training a black-box policy, SignalClaw evolves executable traffic-signal skills that humans can inspect and modify.
- **LLM as an evolutionary guide**: Large language models translate simulation feedback into natural-language improvement signals, helping generate better candidate skills over generations.
- **Interpretable skill structure**: Each skill includes:
  - a rationale,
  - selection guidance,
  - executable code.
  This makes the resulting policy self-documenting and easier for traffic engineers to understand.
- **Event-driven compositional evolution**: The system detects special situations such as emergency vehicles, transit priority, incidents, and congestion via TraCI, then dispatches specialized skills through a priority chain.
- **Independent skill evolution**: Different skills are evolved separately, and can be composed at runtime without retraining.

## Method
SignalClaw uses simulation metrics such as queue percentiles, delay trends, and stagnation as feedback signals. These are converted into natural-language guidance for the LLM, which then proposes refinements to the current skill set. Over time, the evolved skills become more expressive, moving from simple linear rules to conditional strategies with multi-feature interactions.

This connects to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/llm-symbolic-hybrids]] because the system blends search, structured rules, and language-model assistance to produce interpretable policies.

## Findings
On routine traffic scenarios, SignalClaw achieves average delay of about **7.8 to 9.2 seconds**, landing within **3% to 10%** of the best method while maintaining low variance across random seeds.

On event-injected scenarios, it performs especially well:
- lowest emergency delay: **11.2 to 18.5 seconds**
- compared with MaxPressure: **42.3 to 72.3 seconds**
- compared with DQN: **78.5 to 95.3 seconds**
- lowest transit person delay: **9.8 to 11.5 seconds**
- compared with MaxPressure: **38.7 to 45.2 seconds**

In mixed-event settings, the dispatcher composes multiple skills effectively while keeping overall delay stable.

## Why it matters
SignalClaw shows how [[concepts/abstraction-formation]] and [[concepts/compositional-reasoning]] can be pushed into an applied control setting. It suggests that LLMs can serve not only as generators of text, but as guided search agents that help evolve human-readable programs for decision-making systems.

The work is also notable because it addresses a common tradeoff in reinforcement learning: strong performance versus poor interpretability. By evolving explicit code, SignalClaw preserves transparency and enables direct modification by domain experts.

## Related themes
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/compositional-reasoning]]
- [[concepts/interpretable-policies]]
- [[concepts/evolutionary-search]]
- [[concepts/traffic-signal-control]]

## Metadata
- Authors: Da Lei, Feng Xiao, Lu Li, Yuzhan Liu
- Venue: arXiv preprint
- Published: 2026-04-07
- Topic: Program synthesis, symbolic reasoning, and ARC-style problem solving

## Related Concepts
- [[concepts/llm-guided-evolutionary-synthesis]]
- [[concepts/interpretable-control-skills]]
- [[concepts/adaptive-systems]]
- [[concepts/knowledge-integration]]
- [[concepts/self-modifying-code]]
- [[concepts/q-functions]]
- [[concepts/control-barrier-functions]]
