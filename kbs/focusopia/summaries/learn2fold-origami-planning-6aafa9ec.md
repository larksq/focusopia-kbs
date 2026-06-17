---
source_original_title: "Learn2Fold: Structured Origami Generation with World Model Planning"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "learn2fold-origami-planning-6aafa9ec"
source_nickname: "Learn2Fold Origami Planning"
doc_type: short
full_text: sources/learn2fold-origami-planning-6aafa9ec.md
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

# Learn2Fold Origami Planning

## Overview
Learn2Fold tackles the problem of generating valid origami folding sequences from sparse natural-language prompts. The paper argues that origami is a difficult test of physical intelligence because it requires both semantic intent and strict geometric/kinematic correctness. A single invalid crease or collision can break an entire plan, so the task demands long-horizon constructive reasoning rather than one-shot generation.

## Core Idea
The framework splits the problem into two stages:

1. **Semantic proposal** — a large language model proposes candidate folding programs from text.
2. **Physical verification** — a learned graph-structured world model predicts feasibility and likely failure modes before execution.

This separation allows the system to combine symbolic reasoning with grounded simulation, forming a [[concepts/neuro-symbolic-reasoning]] pipeline for structured physical generation.

## Method
Learn2Fold formulates origami synthesis as **conditional program induction** over a **crease-pattern graph**. Instead of directly searching for a perfect folding sequence, the system uses a lookahead planning loop:

- generate candidate programs from the prompt,
- simulate or approximate their outcomes with a learned world model,
- reject physically invalid plans early,
- continue planning until a valid sequence is found.

The world model acts as a differentiable surrogate simulator, making it possible to anticipate collisions, invalid folds, and other failure modes without fully executing every candidate.

## Main Contributions
- A neuro-symbolic framing of origami generation as **program synthesis** over structured geometry.
- A planning architecture that decouples language-based proposal from physical validation.
- A graph-based world model for predicting folding feasibility.
- Evidence that long-horizon spatial reasoning improves when symbolic search is paired with grounded simulation.

## Why It Matters
The paper sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/world-models-for-planning]]. It suggests that difficult reasoning tasks may be solved more reliably when an LLM is used as a proposal mechanism rather than as the final executor, especially in domains with hard constraints and sparse supervision.

## Takeaway
Learn2Fold shows that valid structured generation can emerge from a loop of language-driven abstraction and learned physical verification, rather than from unconstrained generative modeling alone.

## Related Concepts
- [[concepts/world-model-planning]]
- [[concepts/grounded-physical-verification]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/combinatorial-generalization]]
