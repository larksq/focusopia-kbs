---
sources: [summaries/functional-synthesis-embodied-agents.md]
brief: A code-policy synthesis method that grafts cached functions for faster, safer generation.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2311
focusopia_cluster_tags:
  - focusopia/cluster/functional-cache-grafting-2311
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/functional-cache-grafting-2311
---

# Functional Cache Grafting

Functional Cache Grafting is a method for generating embodied-agent code policies by **reusing validated function-level code skeletons and their Transformer key-value (KV) caches** instead of regenerating entire programs from scratch. It aims to make policy synthesis both **faster** and **more robust** in open-domain embodied settings.

## What it is
In code-writing systems for robots and other embodied agents, a language model often has to produce executable control code from a long prompt describing the goal, environment, and constraints. Functional Cache Grafting changes this workflow by treating policy generation as a **compositional reuse problem**:

- retrieve relevant validated functions,
- reuse the cached prompt states attached to those functions,
- compose them into a new policy,
- and patch only the small parts that need task-specific adjustment.

This concept is described in [[summaries/functional-synthesis-embodied-agents]].

## Core mechanism
Functional Cache Grafting combines two ideas:

### 1. Stitching
Multiple cached function segments are assembled into a composite policy. This reduces the need to re-run expensive prefill computation over long prompts.

### 2. Patching
Only the necessary code regions are locally adapted for task-specific parameters or constraints. This keeps the synthesis process efficient while preserving the structure of previously validated logic.

## Why it matters
The approach addresses two major weaknesses of fully generative code-policy synthesis in embodied environments:

- **Delayed decoding** from repetitive prefill over long prompts
- **Low robustness** from hallucinated APIs, missing safety guards, and unstable control flow

By reusing validated code structure, Functional Cache Grafting improves both speed and reliability.

## Key properties
- **Function-level reuse** rather than whole-prompt reuse
- **Validated code skeletons** reduce brittle outputs
- **KV-cache grafting** eliminates redundant computation
- **Minimal decoding** supports rapid policy synthesis
- **Task-conditioned adaptation** preserves flexibility

## Reported outcome
According to the source paper, the method outperforms prompt-level caching baselines such as [[concepts/retrieval-augmented-generation|retrieval-augmented generation]] style cache reuse methods, including RAGCache, with:

- **18.31% higher task success rate**
- **2.3x faster policy synthesis**

## Related concepts
- [[concepts/code-policy-synthesis]]
- [[concepts/embodied-agents]]
- [[concepts/kv-cache-reuse]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/robot-learning]]
- [[concepts/physical-general-intelligence]]