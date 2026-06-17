---
doc_type: short
full_text: sources/0047 - Refined Policy Distillation - From VLA Generalists to RL Experts.md
---

# 0047. Refined Policy Distillation: From VLA Generalists to RL Experts

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Refined Policy Distillation: From VLA Generalists to RL Experts
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.05833v2
- PDF: https://arxiv.org/pdf/2503.05833v2

## Abstract-backed summary

Vision-Language-Action Models (VLAs) have demonstrated remarkable generalization capabilities in
real-world experiments. However, their success rates are often not on par with expert policies, and
they require fine-tuning when the setup changes. In this work, we introduce Refined Policy
Distillation (RPD), a novel Reinforcement Learning (RL)-based policy refinement method that bridges
this performance gap through a combination of on-policy RL with behavioral cloning. The core idea of
RPD is to distill and refine VLAs into compact, high-performing expert policies by guiding the
student policy during RL exploration using the actions of a teacher VLA, resulting in increased
sample efficiency and faster convergence. We complement our method by fine-tuned versions of Octo
and OpenVLA for ManiSkill3 to evaluate RPD in simulation. While this is a key requirement for
applying RL, it also yields new insights beyond existing studies on VLA performance in real-world
settings. Our experimental results across various manipulation tasks show that RPD enables the RL
student to learn expert policies that outperform the VLA teacher in both dense and sparse reward
settings, while also achieving faster convergence than the RL baseline. Our approach is even robust
to changes in camera perspective and can generalize to task variations that the underlying VLA
cannot solve. Our code, dataset, VLA checkpoints, and videos are available at
https://refined-policy-distillation.github.io

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/agile-vla|Agile VLA]]
- [[concepts/aligned-routing-mixture-experts|Aligned Routing Mixture Experts]]

## Source note

- [[sources/0047 - Refined Policy Distillation - From VLA Generalists to RL Experts]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Tobias Jülg, Wolfram Burgard, Florian Walter

