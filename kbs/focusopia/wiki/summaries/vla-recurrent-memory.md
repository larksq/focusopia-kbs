---
doc_type: short
full_text: sources/vla-recurrent-memory.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2416
focusopia_cluster_tags:
  - focusopia/cluster/vla-recurrent-memory-2416
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vla-recurrent-memory-2416
---

# μVLA Recurrent Memory

## Overview

$μ$VLA studies whether **recurrent memory alone** helps **vision-language-action (VLA)** models under **partial observability** in robot manipulation. The paper isolates recurrence from other memory mechanisms by adding a small set of learnable memory tokens to a pretrained VLA backbone and training end to end with **truncated backpropagation through time (TBPTT)**.

## Main contribution

The core contribution is a **controlled isolation study of recurrence** in a strong pretrained VLA model. Instead of combining many memory ideas at once, the authors keep the architecture simple:

- memory is represented by a small set of persistent tokens,
- those tokens are carried across timesteps,
- the model updates them through self-attention,
- training uses TBPTT,
- no auxiliary losses are added,
- no extra retrieval, compression, or hierarchical modules are introduced.

This makes recurrence the only varying factor, clarifying when [[concepts/recurrent-memory]] is enough and when it is not.

## Model family

The paper instantiates this idea as **$μ$VLA**, a family of **OpenVLA-OFT** variants parameterized by:

- memory width `m`,
- TBPTT length `K`,
- memory update rule, either cross-step gradients or a detached EMA-style update.

This design is intended to separate the effect of recurrence from other architectural changes common in prior [[concepts/vision-language-action-models]].

## Findings

### Partial observability benchmarks

On **MIKASA-Robo**, the strongest recurrent setting improves average success on the five training tasks from **0.42 to 0.84**.

On held-out tasks:

- the same memory structure reaches **0.23**,
- the memoryless baseline reaches **0.07**.

This suggests that minimal recurrence can improve performance when the test task requires a memory structure similar to what the model learned during training.

### Limits of recurrence

When the task requires a **different memory structure**, performance stays near baseline. The paper interprets this as evidence that simple in-backbone recurrence has a clear capability envelope: it helps in some partially observable settings, but does not replace more specialized memory mechanisms.

### Full observability check

On **LIBERO**, the strongest recurrent variant achieves **96.2% average success**, showing that adding recurrence does not hurt performance under full observability.

## Interpretation

The paper frames its results as a **calibration of minimal recurrence** for robot manipulation:

- recurrence can be sufficient for some partially observable manipulation problems,
- it generalizes to related memory demands,
- but it is not a universal solution for all memory-dependent tasks.

This is useful for understanding the tradeoff between simple recurrent augmentation and more complex memory systems in robotics and [[concepts/robot-vla]] research.

## Why it matters

$μ$VLA helps disentangle a common design question in robot foundation models: is memory useful because of recurrence itself, or because of the extra machinery often bundled with it? The paper argues for the former in a controlled setting, while also showing the boundaries of that effect.

## Keywords

- [[concepts/partially-observable-manipulation]]
- [[concepts/recurrent-memory]]
- [[concepts/truncated-backpropagation-through-time]]
- [[concepts/vision-language-action-models]]
- [[concepts/robot-manipulation-benchmarks]]
- [[concepts/openvla]]


## Related Concepts
- [[concepts/recurrent-reasoning]]
- [[concepts/working-memory-in-language-models]]
- [[concepts/latent-spatial-memory]]
- [[concepts/vision-language-models]]
- [[concepts/embodied-ai]]
- [[concepts/physical-orchestration]]
- [[concepts/partial-observability]]
