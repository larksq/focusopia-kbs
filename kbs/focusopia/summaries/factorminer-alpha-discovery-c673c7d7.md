---
source_original_title: "FactorMiner: A Self-Evolving Agent with Skills and Experience Memory for Financial Alpha Discovery"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "factorminer-alpha-discovery-c673c7d7"
source_nickname: "FactorMiner Alpha Discovery"
doc_type: short
full_text: sources/factorminer-alpha-discovery-c673c7d7.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# FactorMiner Alpha Discovery

## Overview
FactorMiner is a lightweight, self-evolving agent framework for discovering interpretable financial alpha factors. It addresses a core challenge in [[concepts/alpha-factor-mining]]: the search space is large, but many candidate factors become redundant as the library grows. The paper argues that scalable factor discovery requires not just generation, but also memory of prior attempts and structured evaluation.

## Main Idea
The framework combines two components:

- **Modular Skill Architecture**: executable tools that encapsulate systematic financial evaluation.
- **Experience Memory**: a structured memory of prior mining trials, including both successful patterns and failure constraints.

Together, these components support iterative exploration and help the agent avoid repeatedly testing similar ideas.

## Ralph Loop Paradigm
FactorMiner is organized around a repeated loop:

1. **Retrieve** relevant prior experience
2. **Generate** new factor candidates
3. **Evaluate** candidates with financial tests
4. **Distill** lessons into memory

This loop lets the agent accumulate domain knowledge over time and use it as a prior for future factor search. The paper presents this as a practical way to reduce redundant exploration in a crowded factor library.

## Findings
Across multiple datasets, assets, and markets, FactorMiner reportedly:

- builds a diverse library of high-quality factors
- maintains competitive performance
- keeps redundancy low as the library scales

The central claim is that memory-guided search helps the system focus on more promising directions than naive repeated mining.

## Why It Matters
The work is relevant to [[concepts/systematic-investing]] and [[concepts/quantitative-research-workflows]] because it combines agentic search with financial signal discovery. It also speaks to the problem of the [[concepts/correlation-red-sea]], where too many similar factors make new alpha harder to find.

## Key Concepts
- [[concepts/alpha-factor-mining]]
- [[concepts/interpretable-models]]
- [[concepts/memory-augmented-agents]]
- [[concepts/modular-agent-architectures]]
- [[concepts/retrieval-generation-evaluation-loops]]
- [[concepts/factor-redundancy]]
- [[concepts/quantitative-investing]]

## Takeaway
FactorMiner suggests that factor mining can be made more scalable by turning the search process itself into a learning system: one that remembers prior outcomes, reuses useful skills, and progressively improves its exploration strategy.

## Related Concepts
- [[concepts/agentic-ai-in-finance]]
- [[concepts/llm-enhanced-factor-investing]]
- [[concepts/factor-investing]]
- [[concepts/alpha-evaluation-framework]]
- [[concepts/reinforcement-learning]]
- [[concepts/organizational-learning]]
- [[concepts/feedback-loops-in-ai-dev]]
- [[concepts/risk-modeling]]
- [[concepts/out-of-sample-validation]]
- [[concepts/strategy-durability]]
- [[concepts/strategy-decay]]
- [[concepts/predictive-modeling-in-investing]]
