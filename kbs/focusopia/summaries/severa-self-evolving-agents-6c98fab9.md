---
source_original_title: "SEVerA: Verified Synthesis of Self-Evolving Agents"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "severa-self-evolving-agents-6c98fab9"
source_nickname: "SEVerA Self-Evolving Agents"
doc_type: short
full_text: sources/severa-self-evolving-agents-6c98fab9.md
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

# SEVerA Self-Evolving Agents

## Overview
SEVerA proposes a framework for building self-evolving LLM agents with **formal correctness guarantees**. The paper argues that existing self-evolving agent systems can improve task performance through iterative synthesis and tuning, but they leave safety and correctness unconstrained. SEVerA addresses this by combining [[concepts/program-synthesis]], [[concepts/formal-methods]], and [[concepts/llm-agents]] into a constrained learning pipeline.

## Core idea
The key abstraction is **Formally Guarded Generative Models (FGGM)**. Each model call is wrapped with a formal output contract expressed in first-order logic. The wrapper uses:
- a **rejection sampler** to filter outputs,
- a **verified fallback** to preserve validity when needed,
- and a contract that guarantees every returned output satisfies the specified constraints.

This makes correctness a property of the agent program itself, rather than an after-the-fact evaluation metric.

## SEVerA pipeline
SEVerA organizes synthesis into three stages:

1. **Search**
   - Synthesizes candidate parametric programs.
   - Programs may include FGGM calls.
   - This stage explores the space of agent behaviors.

2. **Verification**
   - Proves the hard constraints hold for all parameter values.
   - Converts the synthesis problem into one where safety is already guaranteed.
   - Reduces the burden on downstream optimization.

3. **Learning**
   - Applies scalable gradient-based optimization.
   - Includes **GRPO-style fine-tuning**.
   - Improves soft task objectives while preserving verified correctness.

## Main findings
The paper reports that SEVerA achieves:
- **zero constraint violations** across evaluated tasks,
- improved performance over unconstrained baselines,
- and gains over strong state-of-the-art baselines.

The results suggest that formal constraints do more than prevent invalid behavior: they can also **guide synthesis toward higher-quality agent programs**.

## Evaluation tasks
SEVerA is evaluated on three classes of problems:
- **Dafny program verification**
- **symbolic math synthesis**
- **policy-compliant agentic tool use** on $\tau^2$-bench

These tasks show the framework working across both symbolic reasoning and practical agent execution settings.

## Why it matters
This work is notable for treating agent generation as a **constrained learning problem** instead of a purely empirical optimization problem. That makes it relevant to research on:
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/verified-ai]]
- [[concepts/safe-agentic-systems]]

It also connects to broader efforts to combine symbolic guarantees with learned models, especially when agents act autonomously on unseen inputs.

## Takeaway
SEVerA shows that self-evolving agents can be both **adaptive** and **formally verified**, using contracts and verification to constrain generation without preventing useful learning.

## Related Concepts
- [[concepts/contract-guarded-generation]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/program-induction]]
- [[concepts/intent-alignment-in-agentic-coding]]
- [[concepts/autonomous-agentic-research]]
- [[concepts/closed-loop-ai-optimization]]
- [[concepts/program-repair-loops]]
- [[concepts/natural-language-to-code-workflows]]
- [[concepts/certificate-based-control]]
