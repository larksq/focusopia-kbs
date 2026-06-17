---
doc_type: source
venue: ICRA 2026
paper_index: 1152
---

# 1152. ABPolicy: Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2602.23901v1
- PDF: https://arxiv.org/pdf/2602.23901v1
- Authors: Fan Yang, Peiguang Jing, Kaihua Qu, Ningyuan Zhao, Yuting Su
- Local PDF: not downloaded

## Linked summary

- [[summaries/1152 - ABPolicy - Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Robotic manipulation requires policies that are smooth and responsive to evolving observations.
However, synchronous inference in the raw action space introduces several challenges, including
intra-chunk jitter, inter-chunk discontinuities, and stop-and-go execution. These issues undermine a
policy's smoothness and its responsiveness to environmental changes. We propose ABPolicy, an
asynchronous flow-matching policy that operates in a B-spline control-point action space. First, the
B-spline representation ensures intra-chunk smoothness. Second, we introduce bidirectional action
prediction coupled with refitting optimization to enforce inter-chunk continuity. Finally, by
leveraging asynchronous inference, ABPolicy delivers real-time, continuous updates. We evaluate
ABPolicy across seven tasks encompassing both static settings and dynamic settings with moving
objects. Empirical results indicate that ABPolicy reduces trajectory jerk, leading to smoother
motion and improved performance. Project website: https://teee000.github.io/ABPolicy/.

