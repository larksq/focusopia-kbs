---
doc_type: short
full_text: sources/diversified-experience-scaling.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2177
focusopia_cluster_tags:
  - focusopia/cluster/scaling-by-diversified-experience-for-vision-language-action-models-2177
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/scaling-by-diversified-experience-for-vision-language-action-models-2177
---

# Scaling by Diversified Experience for Vision-Language-Action Models

This paper presents **SyVLA**, a robust [[concepts/vision-language-action-models|vision-language-action]] model trained with diversified experience to improve real-world robot deployment.

## Main contribution

The core idea is that VLA models struggle when high-level reasoning and low-level control are tightly entangled, and when policy optimization becomes unstable under distribution shift. To address this, the paper introduces two training-side interventions:

- **Intention Decoupling**: separates control-relevant features from reasoning-heavy context so the policy can focus on execution.
- **Similar-sample guided RL**: stabilizes policy updates by using similar experience samples, helping reduce instability and improve robustness under shifting data distributions.

## Key ideas

- [[concepts/robot-learning|Robot learning]] benefits from exposing models to **diversified experience** rather than relying on narrow task trajectories.
- [[concepts/domain-generalization|Generalization]] improves when training reduces dependence on spurious context and better handles distribution shift.
- The method aims to preserve core [[concepts/multimodal-models|vision-language]] capabilities while improving action reliability in physical tasks.

## Findings

According to the abstract, experiments on real-world robotic tasks and multimodal benchmarks show that SyVLA:

- achieves **higher task success rates**,
- provides **stronger out-of-distribution generalization**,
- and **preserves core vision-language capabilities** compared with existing methods.

## Why it matters

This work supports the idea that scaling physical intelligence is not only about larger models, but also about **better experience design** and **training stability**. The paper is relevant to research on [[concepts/physical-general-intelligence|physical general intelligence]], robot policy learning, and robust multimodal control.

## Reference

- Source: arXiv 2606.09009
- Title: *Scaling by Diversified Experience for Vision-Language-Action Models*
- Authors: Leiyu Wang, Zhaofengnian Wang, Xueqi Li, Luoyi Fan, Cewu Lu, Nanyang Ye
- Project page: https://sy-vla.github.io/

## Related Concepts
- [[concepts/diversified-experience-training]]
- [[concepts/intention-decoupling]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/agent-native-rl]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/action-language-alignment]]
- [[concepts/embodied-trajectory-coupled-data]]
- [[concepts/physical-orchestration]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/vision-language-reward-models]]
