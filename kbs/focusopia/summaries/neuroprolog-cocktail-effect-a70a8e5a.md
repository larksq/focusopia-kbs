---
source_original_title: "NeuroProlog: Multi-Task Fine-Tuning for Neurosymbolic Mathematical Reasoning via the Cocktail Effect"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "neuroprolog-cocktail-effect-a70a8e5a"
source_nickname: "NeuroProlog Cocktail Effect"
doc_type: short
full_text: sources/neuroprolog-cocktail-effect-a70a8e5a.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# NeuroProlog Cocktail Effect

## Overview
NeuroProlog is a [[concepts/neurosymbolic-reasoning]] framework for mathematical word problems that compiles solutions into executable Prolog programs, aiming to make LLM reasoning more verifiable and less logically inconsistent. The paper argues that combining multiple symbolic tasks during fine-tuning produces positive transfer that improves compositional reasoning.

## Core idea
The method centers on a **Cocktail training strategy** with three jointly optimized objectives in a shared symbolic space:

1. **Formula-to-rule translation (KB)** — map mathematical formulas into Prolog-style rules.
2. **Natural language-to-program synthesis (SOLVE)** — translate word problems into executable programs.
3. **Program-answer alignment** — ensure generated programs match the correct answers.

This multi-task setup is intended to strengthen [[concepts/program-synthesis]] and symbolic grounding rather than relying on free-form text generation.

## Inference and debugging
At inference time, NeuroProlog adds an **execution-guided decoding pipeline** that:
- runs candidate programs,
- detects error types with a fine-grained taxonomy,
- iteratively repairs programs when possible,
- measures the model’s self-debugging ability.

This makes the system closer to a [[concepts/execution-guided-reasoning]] workflow than to standard LLM answer generation.

## Main findings
The paper reports GSM8K evaluation across four model scales, showing consistent gains from cocktail training over single-task baselines:
- **Qwen-32B:** +5.23% accuracy, statistically significant
- **GPT-OSS-20B:** +3.43% accuracy, statistically significant
- **Llama-3B:** +5.54% accuracy, statistically significant

The results suggest that symbolic supervision can improve not just correctness, but also the structure of reasoning traces.

## Error analysis and scaling effects
A key contribution is the scale-dependent error analysis:
- At **32B scale**, cocktail training shifts errors from largely unfixable **type errors** toward more correctable **domain errors**, enabling high repair performance and reaching **92.7% overall correction**.
- At **8B scale**, the same training removes many syntactic errors but can introduce semantic failures, indicating a **capacity threshold** for reliable type-safe symbolic reasoning.

This suggests that neurosymbolic training benefits depend strongly on model size and representational capacity.

## Why it matters
NeuroProlog contributes to work on:
- [[concepts/symbolic-reasoning]] with formal guarantees,
- [[concepts/neurosymbolic-systems]] that combine LLMs and program execution,
- [[concepts/llm-fine-tuning]] with multi-task supervision,
- [[concepts/self-debugging]] through execution-guided repair.

Its broader lesson is that **symbolic grounding can improve compositional reasoning**, but only when the model has enough capacity to support type-safe program synthesis.

## Metadata
- **Authors:** Pratibha Zunjare, Michael Hsiao
- **Source:** arXiv
- **Topic:** Program synthesis, symbolic reasoning, and ARC-style problem solving
- **Published:** 2026-03-03
- **Updated:** 2026-03-04

## Related Concepts
- [[concepts/execution-guided-program-repair]]
- [[concepts/multi-task-symbolic-grounding]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/automatically-verifiable-reasoning-tasks]]
- [[concepts/verification-centric-evaluation]]
- [[concepts/inference-time-planning]]
- [[concepts/formal_specification_synthesis]]
- [[concepts/subgoal-conditioned-generation]]
- [[concepts/traceable_refinement]]
