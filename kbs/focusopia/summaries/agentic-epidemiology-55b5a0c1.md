---
source_original_title: "Agentic Framework for Epidemiological Modeling"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "agentic-epidemiology-55b5a0c1"
source_nickname: "Agentic Epidemiology"
doc_type: short
full_text: sources/agentic-epidemiology-55b5a0c1.md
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

# Agentic Epidemiology

## Overview
This paper introduces **EPIAGENT**, an agentic framework that treats epidemiological simulator construction as an iterative [[concepts/program-synthesis|program synthesis]] problem. Instead of relying on fixed model families that must be manually redesigned when assumptions change, EPIAGENT automatically synthesizes, calibrates, verifies, and refines disease models.

## Core Idea
The central design choice is an explicit **epidemiological flow graph** intermediate representation. This IR connects scenario specifications to model structure and supports modular correctness checks before code generation. In effect, the framework separates:

- scenario description,
- model structure synthesis,
- verification of constraints,
- compilation into mechanistic simulators,
- parameter learning and refinement.

This makes the workflow more like an expert modeler’s iterative process than a one-shot model generation pipeline.

## Key Contributions
### 1. Agentic synthesis loop
EPIAGENT uses a feedback-driven loop to generate and improve epidemiological simulators. The loop helps prevent model degeneration and accelerates convergence toward valid solutions.

### 2. Flow-graph intermediate representation
The flow graph acts as a bridge between human-readable epidemiological scenarios and executable model code. It enables stronger structural reasoning and correctness validation than direct code generation alone.

### 3. Mechanistic and interpretable modeling
Verified flow graphs are compiled into mechanistic models that support **interpretable parameter learning** while respecting physical and epidemiological constraints.

### 4. Counterfactual scenario analysis
The framework is evaluated on epidemiological case studies and shown to produce consistent counterfactual projections under different assumptions, including:

- vaccination changes,
- immune escape,
- complex growth dynamics.

## Findings
The paper reports that the framework:

- captures complex epidemic growth behavior,
- produces epidemiologically consistent projections,
- benefits from an expert-like agentic feedback loop,
- converges faster toward valid models than naive generation approaches.

## Why It Matters
This work sits at the intersection of [[concepts/symbolic-reasoning|symbolic reasoning]], [[concepts/agentic-workflows|agentic workflows]], and [[concepts/program-synthesis|program synthesis]]. It shows how structured intermediate representations can make scientific model generation more reliable, auditable, and adaptable.

It also connects to broader themes of [[concepts/hybrid-ai-systems|hybrid AI systems]]: combining LLM-style generation with symbolic structure, constraint checking, and mechanistic simulation.

## Use Cases
EPIAGENT is relevant for:

- public health scenario planning,
- rapid redesign of epidemic models,
- constrained scientific code generation,
- interpretable simulation under changing assumptions.

## Summary
EPIAGENT reframes epidemiological simulator building as an iterative, verified synthesis task. By combining an explicit flow-graph IR with agentic refinement, it offers a more adaptable and trustworthy path for generating mechanistic models in evolving public health contexts.


## Related Concepts
- [[concepts/automated-scientific-discovery]]
- [[concepts/program-synthesis]]
- [[concepts/constrained-learning]]
- [[concepts/execution-feedback-learning]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/programmatic-model-repair]]
- [[concepts/interpretable-control]]
- [[concepts/llm-guided-search]]
