---
doc_type: short
full_text: sources/so-101-recovery-analysis.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1942
focusopia_cluster_tags:
  - focusopia/cluster/so-101-recovery-analysis-1942
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/so-101-recovery-analysis-1942
---

# SO-101 Recovery Analysis

## Overview
This document presents a standardized real-world benchmark for evaluating Vision-Language-Action (VLA) and imitation learning policies on the low-cost SO-101 robotic platform. Its main contribution is moving evaluation beyond simulation and binary success rates to include [[concepts/robustness]], [[concepts/failure-analysis]], and [[concepts/recovery]] under realistic deployment conditions.

## What the benchmark covers
The benchmark includes four representative manipulation tasks and unified evaluation protocols designed to compare policies under embodiment uncertainty. The setup emphasizes practical evaluation on affordable hardware rather than expensive robotic systems.

## Models evaluated
The study fine-tunes and evaluates the following policies directly on the physical SO-101 platform:
- π_0.5
- SmolVLA
- Wall-X
- ACT

These models are compared against a baseline imitation learning approach.

## Key findings
- Stronger pretrained VLA policies generally outperform the imitation learning baseline.
- Performance is still highly task-dependent in low-cost real-world deployment.
- [[concepts/execution-instability]] is the dominant failure source.
- Recovery capability varies substantially across architectures.
- Binary success metrics alone miss important differences in how policies fail and recover.

## Evaluation approach
The benchmark adds several analysis layers beyond conventional task success:
- a structured failure taxonomy
- semantic-level failure decomposition
- execution-level failure decomposition
- recovery-aware evaluation metrics

This makes it possible to distinguish between policies that merely complete tasks and policies that remain robust when errors occur.

## Why it matters
The paper argues that evaluation for embodied AI should account for real-world instability, especially on low-cost robots where embodiment noise and execution errors are common. The SO-101 benchmark provides a practical testbed for studying [[concepts/embodied-ai]], [[concepts/robot-benchmarking]], and the gap between simulation and physical deployment.

## Takeaway
SO-101 is positioned as a useful benchmark for assessing VLA systems in realistic low-cost robotics settings, with failure and recovery analysis as central criteria for judging robustness.

## Related Concepts
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/staged-vlm-to-vla-bridging]]
- [[concepts/robotic-inspection]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/embodied-trajectory-coupled-data]]
- [[concepts/autonomy]]
