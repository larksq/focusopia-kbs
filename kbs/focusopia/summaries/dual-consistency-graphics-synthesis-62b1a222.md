---
source_original_title: "Scientific Graphics Program Synthesis via Dual Self-Consistency Reinforcement Learning"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "dual-consistency-graphics-synthesis-62b1a222"
source_nickname: "Dual Consistency Graphics Synthesis"
doc_type: short
full_text: sources/dual-consistency-graphics-synthesis-62b1a222.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Dual Consistency Graphics Synthesis

## Overview
This paper tackles **scientific graphics program synthesis**: converting static visual figures into editable **TikZ** code. The work argues that this task is especially hard for multimodal LLMs because TikZ requires exact spatial structure, reliable execution, and visually faithful reconstruction. The authors frame the problem as a combination of [[concepts/program-synthesis]], [[concepts/scientific-graphics]], and [[concepts/reinforcement-learning]] for visual-code optimization.

## Main Contributions
The paper addresses two bottlenecks in current image-to-TikZ systems:

1. **Data quality gap** — many existing image-TikZ pairs are not strictly executable or visually aligned.
2. **Evaluation gap** — there is no strong benchmark that measures both structural correctness and visual fidelity.

To solve these, the authors introduce a closed-loop framework with three core pieces:

- **SciTikZ-230K**: a large-scale, high-quality dataset built via an execution-centric data engine.
- **SciTikZ-Bench**: a benchmark covering simple geometric shapes through complex hierarchical schematics.
- **Dual Self-Consistency Reinforcement Learning**: an optimization method that uses [[concepts/round-trip-verification]] to penalize degenerate outputs and improve self-consistency.

## Key Ideas
### Execution-centric data construction
The dataset is designed to ensure that generated TikZ code is not just plausible, but actually executable and visually aligned with the target image. This is important for improving training quality in [[concepts/program-synthesis]] settings.

### Benchmarking both structure and appearance
SciTikZ-Bench evaluates more than surface-level similarity. It tests:

- geometric accuracy
- structural logic
- hierarchical schematic understanding
- visual fidelity

This makes it more suitable than benchmarks that only assess one side of the problem.

### Dual self-consistency optimization
The reinforcement learning method uses round-trip checks to compare generated code and reconstructed visuals. The goal is to reduce invalid or degenerate code and encourage outputs that remain stable across code-image-code cycles.

## Results
The trained model, **SciTikZer-8B**, reportedly achieves state-of-the-art performance on this task. The paper claims it outperforms proprietary and large-scale baselines, including Gemini-2.5-Pro and Qwen3-VL-235B-A22B-Instruct.

## Why It Matters
This work is a strong example of combining [[concepts/self-consistency]], execution-based filtering, and reinforcement learning to improve structured generation. It suggests a broader recipe for harder reasoning tasks where outputs must satisfy both symbolic constraints and visual correctness.

## Related Themes
- [[concepts/program-synthesis]] for code generation under constraints
- [[concepts/tikz]] as a symbolic representation for scientific figures
- [[concepts/self-consistency]] as a training and validation signal
- [[concepts/round-trip-verification]] for detecting weak or degenerate generations
- [[concepts/scientific-graphics]] as a practical target domain for structured multimodal reasoning

## Takeaway
The paper shows that high-quality executable data, benchmark design, and round-trip reinforcement learning can substantially improve image-to-code synthesis for scientific figures.

## Related Concepts
- [[concepts/execution-centric-data-curation]]
- [[concepts/visual-code-synthesis]]
- [[concepts/constraint-guided-generation]]
- [[concepts/multi-modal-verification]]
- [[concepts/interactive-program-synthesis]]
- [[concepts/neural-symbolic-verification]]
- [[concepts/probabilistic-program-synthesis]]
- [[concepts/specification-validation]]
- [[concepts/diagnostic-aware-refinement]]
