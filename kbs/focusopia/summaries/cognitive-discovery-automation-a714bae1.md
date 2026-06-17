---
source_original_title: "Can we automatize scientific discovery in the cognitive sciences?"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "cognitive-discovery-automation-a714bae1"
source_nickname: "Cognitive Discovery Automation"
doc_type: short
full_text: sources/cognitive-discovery-automation-a714bae1.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Cognitive Discovery Automation

This document proposes a fully automated, in silico workflow for scientific discovery in the cognitive sciences using [[concepts/llm]]s throughout the research cycle.

## Main idea

The authors argue that traditional cognitive science is slowed by human bottlenecks: researchers must manually design experiments, choose model classes, and interpret results within a limited hypothesis space. To address this, they outline a new paradigm in which each stage of discovery is automated.

## Proposed discovery loop

The framework uses LLMs to support four linked stages:

1. **Experiment generation**
   - Experimental paradigms are sampled from an LLM.
   - The goal is to explore conceptually meaningful task structures rather than only hand-designed tasks.

2. **Behavioral simulation**
   - High-fidelity behavioral data are simulated with foundation models of cognition.
   - This creates a scalable proxy for human data collection.

3. **Model synthesis**
   - Instead of manually crafting cognitive theories, the system uses LLM-based [[concepts/program-synthesis]] to search over candidate algorithmic hypotheses.
   - This makes the hypothesis space much broader and more searchable.

4. **Interestingness optimization**
   - A separate LLM-critic evaluates the conceptual yield of candidate discoveries.
   - The system prioritizes experiments and mechanisms judged to be theoretically informative.

## Key contribution

The paper's central contribution is a vision of automated scientific discovery as a high-throughput discovery engine for cognitive science. Rather than replacing validation, the system is meant to surface promising experiments, abstractions, and mechanisms that can later be tested in human studies.

## Why it matters

- It reframes cognitive science as an [[concepts/automated-science]] problem.
- It connects [[concepts/llm]]-based generation with theory building.
- It treats model discovery as a search process over algorithmic hypotheses.
- It suggests that abstraction and experimental design can be partially delegated to machine systems.

## Relationship to topic area

This document fits the broader theme of [[concepts/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving]] by emphasizing compositional hypothesis search, symbolic structure discovery, and automated generation of reasoning-relevant tasks.

## Takeaway

The paper presents a speculative but concrete blueprint for an automated cognitive science pipeline where LLMs generate experiments, simulate data, synthesize models, and rank discoveries by interestingness.

## Related Concepts
- [[concepts/automated-scientific-discovery]]
- [[concepts/llm-critic-interestingness]]
- [[concepts/llm-guided-symbolic-optimization]]
- [[concepts/laboratory-automation]]
- [[concepts/novelty-filtering]]
- [[concepts/programmatic-model-repair]]
- [[concepts/execution-feedback-learning]]
