---
source_original_title: "Evaluating and Achieving Controllable Code Completion in Code LLM"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "controllable-code-completion-d81d695c"
source_nickname: "Controllable Code Completion"
doc_type: short
full_text: sources/controllable-code-completion-d81d695c.md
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

# Controllable Code Completion

## Overview
This paper argues that standard code-completion evaluation is incomplete because it measures mainly [[concepts/functionality-correctness]] while ignoring whether models can follow explicit user instructions during completion. To address this gap, the authors introduce **C3-Bench**, the first instruction-guided code completion benchmark, and a practical data synthesis pipeline that produces instruction-completion pairs for supervised fine-tuning.

## Main Contribution
The paper’s central contribution is a new evaluation and training framework for **controllable code completion** in code LLMs:

- **C3-Bench**: a benchmark of **2,195** carefully designed completion tasks
- **Broad evaluation**: more than **40 mainstream LLMs** tested on both C3-Bench and conventional benchmarks
- **Instruction-following focus**: explicitly measures whether a model can obey completion constraints, not just produce correct code
- **SFT pipeline**: uses [[concepts/llm-fine-tuning]] with Qwen2.5-Coder to synthesize high-quality instruction-completion pairs
- **Resulting model**: **Qwen2.5-Coder-C3**, which achieves state-of-the-art performance on C3-Bench

## Key Findings
### 1. Functional correctness is not enough
Current benchmarks mostly reward code that works, but they miss a critical real-world requirement: the model must also follow the user’s instructions in the completion context. This makes conventional evaluation insufficient for LLM-assisted programming.

### 2. Open-source and proprietary models differ substantially
The authors find large gaps in instruction-following ability between open-source models and advanced proprietary models when evaluated on completion tasks.

### 3. Data synthesis can improve controllability
A straightforward synthesis pipeline can generate useful instruction-completion training data at scale, enabling effective [[concepts/supervised-fine-tuning]] for controllable behavior.

### 4. Fine-tuning yields a strong specialized model
The fine-tuned **Qwen2.5-Coder-C3** model sets a new high watermark on C3-Bench, showing that targeted training can substantially improve controllable completion.

## Why It Matters
This work reframes code completion as a problem of **instruction-conditioned generation**, not just local token prediction. That matters for real coding assistants, where users often need completions that respect:

- style constraints
- API usage rules
- project conventions
- partial intent expressed in comments or surrounding code

The benchmark therefore helps move code LLM research toward more realistic assistant behavior and better evaluation of [[concepts/code-llm]] systems.

## Research Directions Suggested by the Paper
- Better benchmarks for instruction-aware code generation
- More reliable evaluation beyond pass/fail functional correctness
- Training methods that improve controllability without sacrificing correctness
- Synthetic data pipelines for specialized code-model adaptation
- Understanding the tradeoff between general completion quality and instruction compliance

## Relevance to the Topic Area
Although the paper is not about symbolic reasoning in the classic DreamCoder sense, it connects to broader work on [[concepts/compositional-reasoning]] by emphasizing controlled generation, structured constraints, and the need for abstractions that help models behave predictably in complex tasks.

## Takeaway
C3-Bench exposes a major blind spot in code LLM evaluation and demonstrates that instruction-following code completion can be substantially improved through targeted synthetic training and SFT.

## Related Concepts
- [[concepts/verification-centric-evaluation]]
- [[concepts/evaluation-driven-optimization]]
- [[concepts/interactive-program-disambiguation]]
- [[concepts/formal_specification_synthesis]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/type-guided-program-synthesis]]
