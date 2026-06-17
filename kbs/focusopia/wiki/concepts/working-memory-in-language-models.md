---
brief: Mechanisms that preserve intermediate state for later reasoning or action.
sources: [summaries/vla-recurrent-memory.md]
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2339
focusopia_cluster_tags:
  - focusopia/cluster/working-memory-in-language-models-2339
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/working-memory-in-language-models-2339
---

# Working Memory in Language Models

Working memory in language models refers to any internal or external state mechanism that preserves intermediate information across reasoning steps, turns, or action timesteps. It supports tasks where the relevant context is not fully present at a single moment and must be maintained, updated, or recalled later.

This concept spans both purely textual settings and embodied or multimodal settings such as [[concepts/vision-language-action-models]] and [[concepts/robot-vla]]. In language-only systems, working memory may appear as hidden state, scratchpads, KV caches, recurrence, or tool-assisted state. In agentic and robotic systems, it can also include persistent memory tokens, episodic buffers, retrieval modules, or structured state carried across interactions.

## Core roles

- Preserve intermediate facts, goals, or partial solutions
- Bridge gaps caused by partial observability
- Support multi-step reasoning and long-horizon planning
- Maintain task state across turns, timesteps, or environments
- Reduce reliance on re-deriving information from scratch

## Main implementation patterns

### Internal state

Some models maintain state directly inside the network. This can include recurrent hidden states or memory tokens that persist across steps. The μVLA study shows a minimal version of this idea in a VLA setting: a small set of learnable memory tokens are carried across timesteps and updated through self-attention, with recurrence isolated from other memory mechanisms.

### External memory

Other systems store information outside the model in retrieval databases, caches, logs, or episodic stores. These approaches can scale to longer horizons and more explicit recall, but often introduce additional machinery.

### Hybrid memory

Many modern systems combine internal and external state, using internal memory for short-horizon continuity and external retrieval for longer-term recall.

## What the μVLA paper adds

The paper [[summaries/vla-recurrent-memory]] provides a controlled example of working memory in embodied models. It isolates recurrence inside a pretrained VLA backbone and tests whether minimal in-backbone memory is sufficient under partial observability.

Key takeaways:

- A small recurrent memory can substantially improve performance on partially observable manipulation tasks.
- The benefit depends on the memory structure matching the task.
- Under full observability, recurrence does not cause regression.
- Working memory is useful, but simple recurrence is not universally enough; some tasks require richer memory structure.

This makes μVLA a useful reference point for understanding the boundary between [[concepts/recurrent-memory]] and more elaborate memory systems.

## Related ideas

- [[concepts/recurrent-memory]]
- [[concepts/partial-observability]]
- [[concepts/truncated-backpropagation-through-time]]
- [[concepts/vision-language-action-models]]
- [[concepts/robot-vla]]
- [[summaries/vla-recurrent-memory]]

## Related Sources

- [[summaries/vla-recurrent-memory]] — Controlled study of recurrent memory in partially observable robot manipulation with μVLA.