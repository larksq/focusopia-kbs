---
doc_type: short
full_text: sources/functional-synthesis-embodied-agents.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2400
focusopia_cluster_tags:
  - focusopia/cluster/functional-cache-grafting-robust-and-rapid-code-policy-synthesis-for-embodied-ag-2400
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/functional-cache-grafting-robust-and-rapid-code-policy-synthesis-for-embodied-ag-2400
---

# Functional Cache Grafting: Robust and Rapid Code-Policy Synthesis for Embodied Agents

## Overview
This paper introduces **FCGraft**, a framework for generating executable code policies for embodied agents by combining **retrieved, validated function skeletons** with their associated **Transformer key-value (KV) caches**. The method targets two major weaknesses of code-writing LLMs in open-domain embodied settings: slow generation from long prompts and brittle fully generative decoding.

## Core Idea
Instead of regenerating an entire policy from scratch, FCGraft:
- stores a library of **function-level validated code skeletons**,
- retrieves functions relevant to a new task,
- reuses their prompt-level KV caches,
- and assembles a new policy through **cache grafting**.

This reduces redundant prefill computation and preserves tested control structure.

## Main Components
### 1. Function cache library
FCGraft maintains reusable, validated code fragments paired with their cached prompt states. This makes it possible to reuse prior computation at the level of individual functions rather than whole prompts.

### 2. Stitching
The framework composes multiple cached function segments into a single policy. This supports fast synthesis of task-specific programs without recomputing everything from the beginning.

### 3. Patching
When a task requires small changes, FCGraft only adapts the necessary code regions. This minimizes extra decoding while still satisfying task-specific parameters and constraints.

## Why It Matters
The paper argues that embodied-agent code generation needs both:
- **low latency**, so policies can be produced quickly,
- and **robustness**, so outputs avoid API mismatches, missing safety checks, and unstable logic.

FCGraft addresses both by reusing validated structure instead of relying on fully generative decoding.

## Reported Results
Compared with prompt-level caching methods such as **RAGCache**, FCGraft achieves:
- **18.31% higher task success rate**
- **2.3x faster policy synthesis**

## Key Takeaways
- Code policy generation for embodied agents can benefit from **structural reuse**, not just retrieval of text.
- Function-level cache reuse is a promising path for **fast and robust policy synthesis**.
- The work connects **robot policy generation**, **simulation-to-action pipelines**, and broader efforts toward [[concepts/physical-general-intelligence|physical general intelligence]].

## Related Concepts
- [[concepts/functional-cache-grafting]]
- [[concepts/cross-chunk-caching]]
- [[concepts/refactoring-centric-skill-grounding]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/latency-bounded-decoding]]
- [[concepts/embodied-ai]]
- [[concepts/inference-as-infrastructure]]
- [[concepts/physical-orchestration]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/code-policy-synthesis]]
- [[concepts/embodied-agents]]
- [[concepts/kv-cache-reuse]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/robot-learning]]
- [[concepts/physical-general-intelligence]]