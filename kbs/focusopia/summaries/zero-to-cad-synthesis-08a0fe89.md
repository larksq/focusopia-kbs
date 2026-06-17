---
source_original_title: "Zero-to-CAD: Agentic Synthesis of Interpretable CAD Programs at Million-Scale Without Real Data"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "zero-to-cad-synthesis-08a0fe89"
source_nickname: "Zero-to-CAD Synthesis"
doc_type: short
full_text: sources/zero-to-cad-synthesis-08a0fe89.md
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

# Zero-to-CAD Synthesis

## Summary
Zero-to-CAD presents a framework for generating large-scale, executable CAD construction programs without relying on real construction-history datasets. The core idea is to treat CAD synthesis as an [[concepts/agentic-search]] problem: an LLM operates inside a feedback-driven CAD environment, repeatedly generating code, executing it, inspecting errors or geometry failures, and refining the program until it becomes valid.

The result is a dataset of roughly one million readable and editable CAD sequences, plus a curated 100,000-model subset selected for geometric diversity. These programs go beyond simple sketch-and-extrude workflows and cover a broader operation vocabulary, making the dataset useful for learning richer parametric structure.

## Key ideas
- [[concepts/program-synthesis]] for CAD construction histories rather than final meshes or B-Reps.
- [[concepts/symbolic-reasoning]] through executable program generation, validation, and repair.
- [[concepts/llm-hybrid-systems]] combining language models with tools, execution feedback, and documentation lookup.
- Dataset bootstrapping without real CAD program supervision.
- Emphasis on interpretability: generated programs are meant to be executable, readable, and editable.

## Method
The system embeds an LLM in an interactive CAD loop:
1. Generate a candidate CAD program.
2. Execute it in the CAD environment.
3. Use feedback, tool results, and documentation lookup to diagnose failures.
4. Revise the program iteratively.

This agentic search process encourages both geometric validity and operation diversity, producing construction sequences that are more useful than raw geometry alone for downstream learning.

## Findings
- The method scales to approximately one million valid CAD sequences.
- A high-quality subset of 100,000 models is released for downstream use.
- Fine-tuning a vision-language model on the synthetic data improves reconstruction of editable CAD programs from multi-view images.
- The synthetic-data-trained model outperforms strong baselines, including GPT-5.2, showing that synthetic construction-history data can substitute for missing real-world program annotations.

## Why it matters
Zero-to-CAD addresses a major bottleneck in CAD AI: large geometric datasets exist, but procedural design intent is usually absent. By synthesizing editable programs at scale, the work bridges geometry and parametric interpretation. It is especially relevant to [[concepts/compositional-reasoning]] and [[concepts/abstraction-emergence]], where structured search can generate reusable, interpretable representations from weak or absent supervision.

## Takeaway
The paper shows that agentic, tool-using LLMs can generate massive synthetic CAD program corpora that are both useful for learning and faithful to the editable, procedural nature of CAD.

## Related Concepts
- [[concepts/autonomous-agentic-research]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/closed-loop-ai-optimization]]
- [[concepts/verifiable-synthetic-task-generation]]
- [[concepts/natural-language-to-code-workflows]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/coverage-guided-synthesis]]
- [[concepts/grounded-physical-verification]]
- [[concepts/multi-agent-optimization-pipelines]]
- [[concepts/retrieval-augmented-research-assistance]]
