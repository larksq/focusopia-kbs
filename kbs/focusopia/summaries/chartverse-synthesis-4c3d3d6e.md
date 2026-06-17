---
source_original_title: "ChartVerse: Scaling Chart Reasoning via Reliable Programmatic Synthesis from Scratch"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "chartverse-synthesis-4c3d3d6e"
source_nickname: "ChartVerse Synthesis"
doc_type: short
full_text: sources/chartverse-synthesis-4c3d3d6e.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# ChartVerse Synthesis

ChartVerse is a scalable data-generation framework for improving chart reasoning in vision-language models. It addresses two core weaknesses in existing chart datasets: synthetic charts are often too simple and repetitive, and generated QA pairs frequently contain hallucinations or shallow reasoning.

## Main idea

The paper proposes a two-part pipeline that combines [[concepts/program-synthesis]] with reliability constraints for training data creation:

1. **Complexity-aware chart synthesis**
   - Introduces **Rollout Posterior Entropy (RPE)** as a metric for chart complexity.
   - Uses RPE to guide a **complexity-aware chart coder** that generates diverse, high-complexity charts from executable programs.

2. **Truth-anchored inverse QA synthesis**
   - Uses an **answer-first** process rather than standard question-first generation.
   - Deterministic answers are extracted directly from the source code.
   - Questions are then generated conditional on those anchors.
   - Strict consistency checks are used to reduce hallucination and improve reasoning quality.

## Data and training set construction

ChartVerse filters examples by model fail-rate and distills high-quality chain-of-thought reasoning to increase task difficulty and reasoning depth. Using this pipeline, the authors build:

- **ChartVerse-SFT-600K**
- **ChartVerse-RL-40K**

These datasets are produced with **Qwen3-VL-30B-A3B-Thinking** as the teacher.

## Findings

The resulting **ChartVerse-8B** model achieves state-of-the-art performance on chart reasoning benchmarks. Notably, it:

- surpasses its teacher model in reported performance,
- rivals the stronger **Qwen3-VL-32B-Thinking** model,
- demonstrates that reliable synthetic data can improve chart reasoning substantially.

## Why it matters

This work is relevant to [[concepts/symbolic-reasoning]] and [[concepts/chart-reasoning]] because it shows how executable programs can be used not just to generate visuals, but also to enforce answer correctness and reasoning consistency. It also connects to broader themes in [[concepts/truth-anchored-data-generation]] and compositional dataset construction for harder multimodal reasoning tasks.

## Takeaway

ChartVerse shows that combining programmatic synthesis, complexity control, and truth-anchored QA generation can produce large-scale training data that is both diverse and reliable for chart understanding.

## Related Concepts
- [[concepts/complexity-aware-synthesis]]
- [[concepts/program-induction]]
- [[concepts/verifiable-synthetic-task-generation]]
- [[concepts/chain-of-thought-reasoning]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/template-based-code-generation]]
- [[concepts/coverage-guided-synthesis]]
- [[concepts/symbolic-neural-hybrids]]
