---
doc_type: short
full_text: sources/recovla-reward-compilation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2199
focusopia_cluster_tags:
  - focusopia/cluster/recovla-vlm-guided-reward-compilation-for-failure-recovery-in-vision-language-ac-2199
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/recovla-vlm-guided-reward-compilation-for-failure-recovery-in-vision-language-ac-2199
---

# ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies

## Overview
ReCoVLA proposes a failure-conditioned residual recovery framework for [[concepts/vision-language-action policies]] that keeps a pretrained VLA policy frozen and adds a separate recovery policy for off-nominal states. Instead of letting a [[concepts/vision-language-models]] system directly output actions or scalar rewards, ReCoVLA uses the VLM as a semantic reward selector that identifies the failure mode and recovery stage, then compiles a structured reward mask for training.

## Core Idea
The method decouples two problems:
1. **High-level failure understanding** — handled by an external VLM.
2. **Low-level corrective control** — handled by a residual policy trained in simulation.

This design aims to make recovery more robust across different pretrained VLAs while avoiding brittle direct action generation from the VLM.

## Method Summary
- Freeze the base VLA policy.
- Use the VLM to infer a recovery descriptor and reward mask.
- Train a residual recovery policy in simulation using the compiled reward.
- Deploy the learned recovery policy zero-shot to real robots via [[concepts/sim-to-real transfer]].

## Main Contributions
- A [[concepts/reward compilation]] framework for failure recovery.
- A VLM-guided mechanism for selecting task-relevant reward components.
- A residual-policy approach that works with different pretrained VLA backbones.
- Evidence that structured recovery training improves both simulated and physical performance.

## Findings
Across short-horizon, long-horizon, and contact-rich manipulation tasks, ReCoVLA outperformed the tested baselines on average.

Reported results:
- **Simulation:** average success improved from **36.7%** for the fine-tuned $π_{0.5}$ baseline to **66.7%** with ReCoVLA.
- **Physical zero-shot sim-to-real:** ReCoVLA achieved the best average performance, with **61.7%** success.

## Why It Matters
ReCoVLA shows that VLMs can be most useful not as direct controllers, but as semantic mediators that help compile training signals for recovery behavior. This is a practical route toward more resilient manipulation systems and better [[concepts/failure recovery]] in robot learning.

## Related Concepts
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/vision-language-reward-models]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/runtime-safety-filters]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/physical-orchestration]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/frozen-backbone-routing]]
- [[concepts/intention-decoupling]]
- [[concepts/selective-language-activation]]
- [[concepts/embodied-ai]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/vision-language-action policies]]
- [[concepts/vision-language-models]]
- [[concepts/reward compilation]]
- [[concepts/failure recovery]]
- [[concepts/sim-to-real transfer]]

## Source
- arXiv: 2606.09630
- Title: *ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies*
- Authors: Haodi Hu, Chung-Ta Huang, Jing Liu, Ye Wang, Kei Suzuki, Matthew Brand, Toshiaki Koike-Akino